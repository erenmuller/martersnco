/**
 * When an introductory call can be booked.
 *
 * Plain functions with no server dependencies: the page uses them to draw the
 * calendar and the server action uses the same rules to reject a slot the
 * page would never have offered.
 *
 * Every slot is defined in Dubai time. The UAE has no daylight saving, so the
 * offset is a constant +04:00 and slot arithmetic needs no time-zone library.
 */

export const BOOKING = {
  timeZone: "Asia/Dubai",
  timeZoneLabel: "Dubai time (GST)",
  utcOffsetMinutes: 4 * 60,
  durationMinutes: 30,
  /** Monday to Friday, as `Date.getUTCDay()` numbers. */
  workingDays: [1, 2, 3, 4, 5],
  /** First and last start times, inclusive, in Dubai local time. */
  firstSlot: "10:00",
  lastSlot: "17:30",
  /** How far ahead the calendar reaches. */
  horizonDays: 21,
  /** A slot must start at least this long after the booking is made. */
  minimumNoticeHours: 12,
} as const;

export type SlotDay = {
  /** Dubai calendar date, YYYY-MM-DD. */
  date: string;
  /** Slot start instants as ISO strings in UTC. */
  slots: string[];
};

function minutes(clock: string): number {
  const [h, m] = clock.split(":").map(Number);
  return h * 60 + m;
}

/** All slots the rules allow from `now`, before removing booked ones. */
export function candidateSlots(now: Date = new Date()): SlotDay[] {
  const offsetMs = BOOKING.utcOffsetMinutes * 60_000;
  const earliest = now.getTime() + BOOKING.minimumNoticeHours * 3_600_000;
  // "Today" as a Dubai calendar date, held in a Date whose UTC fields read as
  // Dubai wall-clock fields.
  const localToday = new Date(now.getTime() + offsetMs);
  const days: SlotDay[] = [];

  for (let i = 0; i <= BOOKING.horizonDays; i++) {
    const day = new Date(
      Date.UTC(
        localToday.getUTCFullYear(),
        localToday.getUTCMonth(),
        localToday.getUTCDate() + i,
      ),
    );
    if (!(BOOKING.workingDays as readonly number[]).includes(day.getUTCDay())) continue;

    const slots: string[] = [];
    for (
      let m = minutes(BOOKING.firstSlot);
      m <= minutes(BOOKING.lastSlot);
      m += BOOKING.durationMinutes
    ) {
      const start = day.getTime() + m * 60_000 - offsetMs;
      if (start >= earliest) slots.push(new Date(start).toISOString());
    }
    if (slots.length) days.push({ date: day.toISOString().slice(0, 10), slots });
  }

  return days;
}

/** Candidate slots minus the ones already taken. Drops days left empty. */
export function availableSlots(taken: Iterable<string>, now?: Date): SlotDay[] {
  const takenMs = new Set([...taken].map((iso) => new Date(iso).getTime()));
  return candidateSlots(now)
    .map((day) => ({
      ...day,
      slots: day.slots.filter((iso) => !takenMs.has(new Date(iso).getTime())),
    }))
    .filter((day) => day.slots.length > 0);
}

/** True when `iso` is exactly one of the slots the rules would offer now. */
export function isBookableSlot(iso: string, now?: Date): boolean {
  const target = new Date(iso).getTime();
  if (Number.isNaN(target)) return false;
  return candidateSlots(now).some((day) =>
    day.slots.some((slot) => new Date(slot).getTime() === target),
  );
}

/** "Tuesday 30 September 2026, 14:00 – 14:30" in the given zone. */
export function formatSlot(iso: string, timeZone: string = BOOKING.timeZone): string {
  const start = new Date(iso);
  const end = new Date(start.getTime() + BOOKING.durationMinutes * 60_000);
  const date = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).format(start);
  const time = (d: Date) =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone,
    }).format(d);
  return `${date}, ${time(start)} – ${time(end)}`;
}
