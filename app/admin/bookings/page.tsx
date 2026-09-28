import AdminNotice from "@/components/AdminNotice";
import AdminPageHeader from "@/components/AdminPageHeader";
import AdminSubmitButton from "@/components/AdminSubmitButton";
import Badge from "@/components/Badge";
import { deleteBookingAction, setBookingStatusAction } from "@/app/admin/_actions/bookings";
import { requireAdmin } from "@/lib/auth";
import { BOOKING, formatSlot } from "@/lib/booking";
import { formatDateTime } from "@/lib/format";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Booking } from "@/lib/types";

type SearchParams = Promise<{
  view?: string;
  notice?: string | string[];
  error?: string | string[];
}>;

export default async function BookingsPage({ searchParams }: { searchParams: SearchParams }) {
  // Service-role client, so authorize locally rather than trusting the layout.
  await requireAdmin();
  const params = await searchParams;
  const view = params.view === "past" || params.view === "cancelled" ? params.view : "upcoming";
  const now = new Date().toISOString();
  let bookings: Booking[] = [];
  let loadError: string | null = null;

  try {
    const admin = createAdminClient();
    let request = admin.from("bookings").select("*");
    if (view === "upcoming") {
      request = request.eq("status", "confirmed").gte("starts_at", now).order("starts_at");
    } else if (view === "past") {
      request = request
        .eq("status", "confirmed")
        .lt("starts_at", now)
        .order("starts_at", { ascending: false });
    } else {
      request = request.eq("status", "cancelled").order("starts_at", { ascending: false });
    }
    const result = await request;
    if (result.error) loadError = result.error.message;
    bookings = (result.data ?? []) as Booking[];
  } catch (error) {
    loadError = error instanceof Error ? error.message : "Bookings are unavailable.";
  }

  const returnTo = `/admin/bookings${view === "upcoming" ? "" : `?view=${view}`}`;

  return (
    <>
      <AdminPageHeader
        eyebrow="Client acquisition"
        title="Bookings"
        description={`${BOOKING.durationMinutes}-minute intro calls booked from /booking. Times are ${BOOKING.timeZoneLabel}. Cancelling a booking reopens its slot on the website.`}
      />
      <AdminNotice notice={params.notice} error={params.error} />
      {loadError ? (
        <p className="notice notice-error" role="alert">
          Bookings could not be loaded: {loadError}
        </p>
      ) : null}

      <nav aria-label="Booking view" className="mb-6 flex flex-wrap gap-2">
        {[
          ["upcoming", "Upcoming"],
          ["past", "Past"],
          ["cancelled", "Cancelled"],
        ].map(([value, label]) => (
          <a
            key={value}
            href={value === "upcoming" ? "/admin/bookings" : `/admin/bookings?view=${value}`}
            aria-current={view === value ? "page" : undefined}
            className={`btn btn-sm ${view === value ? "btn-primary" : "btn-secondary"}`}
          >
            {label}
          </a>
        ))}
      </nav>

      <section aria-labelledby="booking-list-title">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="booking-list-title" className="display-s">
            {view === "upcoming" ? "Upcoming calls" : view === "past" ? "Past calls" : "Cancelled calls"}
          </h2>
          <span className="mono text-[0.6875rem] text-ink-45">{bookings.length} bookings</span>
        </div>

        {bookings.length ? (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <article className="card" key={booking.id}>
                <header className="flex flex-col gap-4 border-b border-rule pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="mono text-[0.75rem] text-pine">{formatSlot(booking.starts_at)}</p>
                    <h3 className="display-s mt-2">{booking.name}</h3>
                    <p className="mt-2 text-[0.875rem] text-ink-70">
                      <a className="text-pine underline underline-offset-2" href={`mailto:${booking.email}`}>
                        {booking.email}
                      </a>
                      {booking.company ? ` · ${booking.company}` : ""}
                    </p>
                    <p className="mono mt-2 text-[0.6875rem] text-ink-45">
                      Booked {formatDateTime(booking.created_at)} UTC
                      {booking.timezone ? ` · visitor in ${booking.timezone}` : ""}
                    </p>
                  </div>
                  <Badge tone={booking.status === "cancelled" ? "neutral" : "pending"}>
                    {booking.status === "cancelled" ? "Cancelled" : "Confirmed"}
                  </Badge>
                </header>

                {booking.notes ? (
                  <p className="my-5 whitespace-pre-wrap text-[0.9375rem] leading-relaxed text-ink-70">
                    {booking.notes}
                  </p>
                ) : (
                  <p className="my-5 text-[0.875rem] text-ink-45">No notes left.</p>
                )}

                <div className="flex flex-wrap gap-3 border-t border-rule pt-5">
                  <form action={setBookingStatusAction}>
                    <input type="hidden" name="id" value={booking.id} />
                    <input
                      type="hidden"
                      name="status"
                      value={booking.status === "cancelled" ? "confirmed" : "cancelled"}
                    />
                    <input type="hidden" name="returnTo" value={returnTo} />
                    <AdminSubmitButton
                      tone="secondary"
                      confirmMessage={
                        booking.status === "cancelled"
                          ? undefined
                          : `Cancel the call with ${booking.name}? This does not email them.`
                      }
                    >
                      {booking.status === "cancelled" ? "Restore booking" : "Cancel booking"}
                    </AdminSubmitButton>
                  </form>
                  <form action={deleteBookingAction}>
                    <input type="hidden" name="id" value={booking.id} />
                    <input type="hidden" name="returnTo" value={returnTo} />
                    <AdminSubmitButton
                      tone="danger"
                      pendingLabel="Deleting…"
                      confirmMessage={`Permanently delete the booking from ${booking.name}?`}
                    >
                      Delete
                    </AdminSubmitButton>
                  </form>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty">
            {view === "upcoming" ? "No calls booked yet." : "No bookings match this view."}
          </div>
        )}
      </section>
    </>
  );
}
