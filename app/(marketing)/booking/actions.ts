"use server";

import { z } from "zod";
import { isBookableSlot } from "@/lib/booking";
import { bookingConfirmationEmail, bookingNotificationEmail } from "@/lib/email/booking";
import { sendEmail } from "@/lib/email/send";
import { isSeoSpam } from "@/lib/lead-spam";
import { withinRateLimits } from "@/lib/rate-limit";
import { site } from "@/lib/site";
import { createAdminClient } from "@/lib/supabase/admin";

const DEFAULT_NOTIFY = ["ali@martersandco.com", "eren@martersandco.com"];

/** Who hears about a new booking. BOOKING_NOTIFY_EMAILS overrides, comma-separated. */
function notifyRecipients(): string[] {
  const configured = process.env.BOOKING_NOTIFY_EMAILS?.split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  return configured?.length ? configured : DEFAULT_NOTIFY;
}

const BookingSchema = z.object({
  slot: z.string().min(1, "Choose a time for the call."),
  name: z.string().trim().min(1, "Tell us your name.").max(120),
  email: z
    .string()
    .trim()
    .min(3, "We need an email to send the invitation to.")
    .max(200)
    .email("That does not look like an email address."),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  notes: z
    .string()
    .trim()
    .max(2000, "Please keep this under 2000 characters.")
    .optional()
    .or(z.literal("")),
  timezone: z.string().trim().max(64).optional().or(z.literal("")),
});

type BookingField = keyof z.infer<typeof BookingSchema>;

export type BookingState = {
  status: "idle" | "ok" | "error";
  message?: string;
  fieldErrors?: Partial<Record<BookingField, string>>;
  /** The booked slot, echoed back for the confirmation screen. */
  slot?: string;
  /** Set when the chosen slot was taken, so the page can drop it. */
  takenSlot?: string;
};

function field(formData: FormData, key: string): string | undefined {
  const entry = formData.get(key);
  return typeof entry === "string" ? entry : undefined;
}

export async function bookCall(
  _prev: BookingState,
  formData: FormData,
): Promise<BookingState> {
  // Honeypot. A real person never fills a field they cannot see.
  if (formData.get("website")) {
    return { status: "ok", slot: field(formData, "slot") };
  }

  const parsed = BookingSchema.safeParse({
    slot: field(formData, "slot"),
    name: field(formData, "name"),
    email: field(formData, "email"),
    company: field(formData, "company"),
    notes: field(formData, "notes"),
    timezone: field(formData, "timezone"),
  });

  if (!parsed.success) {
    const fieldErrors: BookingState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as BookingField;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Check the highlighted fields.", fieldErrors };
  }

  const data = parsed.data;
  if (!isBookableSlot(data.slot)) {
    return {
      status: "error",
      message: "That time is no longer available. Please choose another.",
      takenSlot: data.slot,
    };
  }
  const startsAt = new Date(data.slot).toISOString();

  if (
    isSeoSpam({
      name: data.name,
      email: data.email,
      company: data.company,
      message: data.notes ?? "",
    })
  ) {
    console.info("[bookCall] dropped SEO pitch from", data.email);
    return { status: "ok", slot: startsAt };
  }

  try {
    // Service role: anon has no grant on `bookings`.
    const supabase = createAdminClient();

    const allowed = await withinRateLimits(supabase, "booking", data.email, {
      email: 3,
      address: 6,
      windowSeconds: 86_400,
    });
    if (!allowed) {
      return {
        status: "error",
        message: `Too many bookings from you today. Email ${site.email} and we will find a time.`,
      };
    }

    const { error } = await supabase.from("bookings").insert({
      starts_at: startsAt,
      name: data.name,
      email: data.email,
      company: data.company || null,
      notes: data.notes || null,
      timezone: data.timezone || null,
    });

    // 23505: the partial unique index on confirmed slots. Someone else got
    // there first.
    if (error?.code === "23505") {
      return {
        status: "error",
        message: "Someone booked that time a moment ago. Please choose another.",
        takenSlot: startsAt,
      };
    }
    if (error) throw error;
  } catch (err) {
    console.error("[bookCall]", err);
    return {
      status: "error",
      message: `We could not book that. Email ${site.email} and we will find a time.`,
    };
  }

  // The booking is recorded; mail is best-effort and never undoes it.
  // sendEmail logs its own failures.
  const emailInput = {
    startsAt,
    name: data.name,
    email: data.email,
    company: data.company || null,
    notes: data.notes || null,
    timezone: data.timezone || null,
  };
  await Promise.all([
    sendEmail({
      to: notifyRecipients(),
      replyTo: data.email,
      ...bookingNotificationEmail(emailInput),
    }),
    sendEmail({ to: data.email, ...bookingConfirmationEmail(emailInput) }),
  ]);

  return { status: "ok", slot: startsAt };
}
