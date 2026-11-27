"use server";

import { z } from "zod";
import { requestableDocuments } from "@/lib/legal";
import { withinRateLimits } from "@/lib/rate-limit";
import { site } from "@/lib/site";
import { createAdminClient } from "@/lib/supabase/admin";

const documentIds = requestableDocuments.map((d) => d.id) as [
  (typeof requestableDocuments)[number]["id"],
  ...(typeof requestableDocuments)[number]["id"][],
];

const RequestSchema = z.object({
  name: z.string().trim().min(1, "Tell us your name.").max(120),
  email: z
    .string()
    .trim()
    .min(3, "We need an email to send the documents to.")
    .max(200)
    .email("That does not look like an email address."),
  company: z
    .string()
    .trim()
    .min(1, "Tell us which company you are with.")
    .max(160),
  documents: z
    .array(z.enum(documentIds))
    .min(1, "Choose at least one document."),
  note: z
    .string()
    .trim()
    .max(1000, "Please keep this under 1000 characters.")
    .optional()
    .or(z.literal("")),
});

type Field = keyof z.infer<typeof RequestSchema>;

export type DocumentRequestValues = {
  name: string;
  email: string;
  company: string;
  note: string;
  documents: string[];
};

export type DocumentRequestState = {
  status: "idle" | "ok" | "error";
  message?: string;
  fieldErrors?: Partial<Record<Field, string>>;
  /** What was sent, so a refused form can be shown again as it was. */
  values?: DocumentRequestValues;
};

function value(formData: FormData, key: string) {
  const entry = formData.get(key);
  return typeof entry === "string" ? entry : "";
}

/**
 * A request for the documents we send on request. It lands in the lead inbox
 * marked `website:document-request`, so a person who can see who is asking
 * sends them.
 */
export async function requestDocuments(
  _prev: DocumentRequestState,
  formData: FormData,
): Promise<DocumentRequestState> {
  // Honeypot. A real person never fills a field they cannot see.
  if (formData.get("website")) return { status: "ok" };

  const values: DocumentRequestValues = {
    name: value(formData, "name"),
    email: value(formData, "email"),
    company: value(formData, "company"),
    note: value(formData, "note"),
    documents: formData
      .getAll("documents")
      .filter((d): d is string => typeof d === "string"),
  };
  const parsed = RequestSchema.safeParse(values);

  if (!parsed.success) {
    const fieldErrors: DocumentRequestState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as Field;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Check the highlighted fields.",
      fieldErrors,
      values,
    };
  }

  const data = parsed.data;
  const wanted = requestableDocuments
    .filter((d) => data.documents.includes(d.id))
    .map((d) => `${d.label} (${d.reference})`)
    .join(", ");
  const message = [
    `Document request: ${wanted}.`,
    data.note ? `Note: ${data.note}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  try {
    // Service role: an anonymous visitor has no RLS grant on `leads`.
    const supabase = createAdminClient();
    const allowed = await withinRateLimits(supabase, "documents", data.email, {
      email: 3,
      address: 10,
      windowSeconds: 3600,
    });
    if (!allowed) {
      return {
        status: "error",
        message: `That form has been sent too often. Wait an hour or email ${site.email}.`,
        values,
      };
    }

    const { error } = await supabase.from("leads").insert({
      name: data.name,
      email: data.email,
      company: data.company,
      employees: null,
      message,
      source: "website:document-request",
    });
    if (error) throw error;
  } catch (err) {
    console.error("[requestDocuments]", err);
    return {
      status: "error",
      message: `We could not record that. Email ${site.email} and we will send them from there.`,
      values,
    };
  }

  return { status: "ok" };
}
