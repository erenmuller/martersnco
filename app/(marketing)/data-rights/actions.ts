"use server";

import { z } from "zod";
import { DATA_RIGHTS } from "@/lib/data-rights";
import { sendEmail } from "@/lib/email/send";
import { withinRateLimits } from "@/lib/rate-limit";
import { site } from "@/lib/site";
import { createAdminClient } from "@/lib/supabase/admin";

const RequestSchema = z.object({
  name: z.string().trim().min(1, "Tell us your name.").max(120),
  email: z
    .string()
    .trim()
    .min(3, "We need an email to reply to.")
    .max(200)
    .email("That does not look like an email address."),
  right: z.enum(DATA_RIGHTS, { errorMap: () => ({ message: "Choose a right." }) }),
  details: z.string().trim().max(3000, "Please keep this under 3000 characters.").optional().or(z.literal("")),
  businessCenter: z.string().trim().max(160).optional().or(z.literal("")),
});

type Field = keyof z.infer<typeof RequestSchema>;

export type DataRightsState = {
  status: "idle" | "ok" | "error";
  message?: string;
  fieldErrors?: Partial<Record<Field, string>>;
};

const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function value(formData: FormData, key: string) {
  const entry = formData.get(key);
  return typeof entry === "string" ? entry : undefined;
}

export async function submitDataRightsRequest(
  _prev: DataRightsState,
  formData: FormData,
): Promise<DataRightsState> {
  // Honeypot.
  if (formData.get("website")) return { status: "ok" };

  const leasing = value(formData, "leases") === "yes";
  const parsed = RequestSchema.safeParse({
    name: value(formData, "name"),
    email: value(formData, "email"),
    right: value(formData, "right"),
    details: value(formData, "details"),
    businessCenter: leasing ? value(formData, "businessCenter") : "",
  });

  if (!parsed.success) {
    const fieldErrors: DataRightsState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as Field;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Check the highlighted fields.", fieldErrors };
  }

  const data = parsed.data;
  if (leasing && !data.businessCenter) {
    return {
      status: "error",
      message: "Check the highlighted fields.",
      fieldErrors: { businessCenter: "Tell us which business center." },
    };
  }

  try {
    const allowed = await withinRateLimits(createAdminClient(), "data-rights", data.email, {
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
  } catch (err) {
    // A rate-limit outage must not block someone exercising a legal right.
    console.error("[dataRights] rate limit unavailable", err);
  }

  const lines = [
    ["Name", data.name],
    ["Email", data.email],
    ["Right", data.right],
    ["Business center", leasing ? data.businessCenter! : "Not a business center request"],
    ["Details", data.details || "None given"],
  ];

  const result = await sendEmail({
    to: site.email,
    replyTo: data.email,
    subject: `Data rights request: ${data.right}`,
    text: lines.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<p>New data rights request from the website.</p><table cellpadding="6">${lines
      .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
      .join("")}</table>`,
  });

  if (!result.ok) {
    console.error("[dataRights] email failed", result.error);
    return {
      status: "error",
      message: `We could not send that. Email ${site.email} and we will pick it up there.`,
    };
  }

  return { status: "ok" };
}
