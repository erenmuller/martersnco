"use server";

import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSeoSpam } from "@/lib/lead-spam";
import { withinRateLimits } from "@/lib/rate-limit";
import { site } from "@/lib/site";

const LeadSchema = z.object({
  name: z.string().trim().min(1, "Tell us your name.").max(120),
  email: z
    .string()
    .trim()
    .min(3, "We need an email to reply to.")
    .max(200)
    .email("That does not look like an email address."),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  employees: z.string().trim().max(40).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(20, "A sentence or two more, so we can give you a useful answer.")
    .max(4000, "Please keep this under 4000 characters."),
});

export type LeadState = {
  status: "idle" | "ok" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof z.infer<typeof LeadSchema>, string>>;
};

async function recordLead(
  formData: FormData,
  source: "website:contact" | "website:homepage-process-prompt" | "website:discovery-audit",
): Promise<LeadState> {
  // Honeypot. A real person never fills a field they cannot see.
  if (formData.get("website")) {
    return { status: "ok" };
  }

  const parsed = LeadSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company"),
    employees: formData.get("employees"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const fieldErrors: LeadState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof z.infer<typeof LeadSchema>;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Check the highlighted fields.",
      fieldErrors,
    };
  }

  // Unsolicited SEO pitches get the same silent success as the honeypot, so
  // the sender has no signal to reword around. Checked before rate limiting.
  if (isSeoSpam(parsed.data)) {
    console.info("[submitLead] dropped SEO pitch from", parsed.data.email);
    return { status: "ok" };
  }

  try {
    // Service role: an anonymous visitor has no RLS grant on `leads`,
    // which is what keeps the table unreadable and unspammable from the client.
    const supabase = createAdminClient();

    // Apply both a per-address and per-email fixed window.
    const allowed = await withinRateLimits(supabase, "contact", parsed.data.email, {
      email: 3,
      address: 10,
      windowSeconds: 3600,
    });
    if (!allowed) {
      return {
        status: "error",
        message: `That form has been sent too often. Wait an hour or email ${site.email}.`,
      };
    }

    const { error } = await supabase.from("leads").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company || null,
      employees: parsed.data.employees || null,
      message: parsed.data.message,
      source,
    });

    if (error) throw error;
  } catch (err) {
    console.error("[submitLead]", err);
    return {
      status: "error",
      message:
        `We could not record that. Email ${site.email} and we will pick it up there.`,
    };
  }

  return { status: "ok" };
}

export async function submitLead(
  _prev: LeadState,
  formData: FormData,
): Promise<LeadState> {
  return recordLead(formData, "website:contact");
}

export async function submitProcessLead(
  _prev: LeadState,
  formData: FormData,
): Promise<LeadState> {
  return recordLead(formData, "website:homepage-process-prompt");
}

export async function submitDiscoveryLead(
  _prev: LeadState,
  formData: FormData,
): Promise<LeadState> {
  return recordLead(formData, "website:discovery-audit");
}
