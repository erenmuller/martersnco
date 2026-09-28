import type { Metadata } from "next";
import Link from "next/link";
import BookingForm from "./BookingForm";
import Arrow from "@/components/Arrow";
import JsonLd from "@/components/JsonLd";
import { availableSlots, BOOKING, candidateSlots } from "@/lib/booking";
import { breadcrumbs, pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = pageMetadata({
  title: "Book a call — 30 minutes with Marters & Co.",
  description:
    "Pick a time for a free 30-minute call with Marters & Co. Tell us what is slowing your business down and we will talk through a practical way forward.",
  path: "/booking",
});

// Availability changes with every booking, so never serve a cached calendar.
export const dynamic = "force-dynamic";

async function takenSlots(): Promise<string[]> {
  const days = candidateSlots();
  if (!days.length) return [];
  try {
    const { data, error } = await createAdminClient()
      .from("bookings")
      .select("starts_at")
      .eq("status", "confirmed")
      .gte("starts_at", days[0].slots[0])
      .lte("starts_at", days.at(-1)!.slots.at(-1)!);
    if (error) throw error;
    return (data ?? []).map((row) => row.starts_at as string);
  } catch (error) {
    // Show the full calendar rather than none. The insert's unique index
    // still refuses a slot that is already taken.
    console.error("[booking] could not load taken slots", error);
    return [];
  }
}

export default async function BookingPage() {
  const days = availableSlots(await takenSlots());

  return (
    <>
      <JsonLd data={breadcrumbs({ name: "Book a call", path: "/booking" })} />
      <section className="contact-page page">
        <Link href="/" className="contact-back">
          ← Back to the firm
        </Link>
        <div className="enquiry-spread">
          <div className="enquiry-intro">
            <span className="studio-label">
              <span className="status-dot" /> Book a call
            </span>
            <h1>
              Thirty minutes,
              <br />
              <span>on us.</span>
            </h1>
            <p>
              Pick a time that suits you. Bring the task that takes the most
              time and we’ll talk through where to start.
            </p>
            <div className="contact-expectations">
              <p>
                {BOOKING.durationMinutes} minutes by video. Free, no obligation.
                <br />
                Times are shown in {BOOKING.timeZoneLabel}.
              </p>
            </div>
            <Link href="/contact" className="text-link">
              Prefer to write? Send an enquiry <Arrow diagonal />
            </Link>
          </div>
          <BookingForm days={days} />
        </div>
        <div className="contact-bottom">
          <span>Dubai International Financial Centre · UAE &amp; GCC</span>
          <p>
            Can’t find a time?{" "}
            <a href={`mailto:${site.email}`}>
              {site.email} <span aria-hidden="true">↗</span>
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
