"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useMemo, useRef, useState } from "react";
import Arrow from "@/components/Arrow";
import { BOOKING, formatSlot, type SlotDay } from "@/lib/booking";
import { site } from "@/lib/site";
import { bookCall, type BookingState } from "./actions";

const initial: BookingState = { status: "idle" };

// Server-rendered labels are built by hand, not with Intl: Node and browsers
// ship different locale data ("Sept" vs "Sep"), which breaks hydration.
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** A Dubai calendar date (YYYY-MM-DD), short or long. */
function dayLabel(date: string, long = false): string {
  const d = new Date(`${date}T00:00:00Z`);
  const weekday = WEEKDAYS[d.getUTCDay()];
  const month = MONTHS[d.getUTCMonth()];
  return long
    ? `${weekday} ${d.getUTCDate()} ${month}`
    : `${weekday.slice(0, 3)} ${d.getUTCDate()} ${month.slice(0, 3)}`;
}

/** HH:mm in Dubai. The offset is fixed, so plain arithmetic is exact. */
function slotTime(iso: string): string {
  const d = new Date(new Date(iso).getTime() + BOOKING.utcOffsetMinutes * 60_000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}

export default function BookingForm({ days: initialDays }: { days: SlotDay[] }) {
  const [state, formAction, pending] = useActionState(bookCall, initial);
  const [taken, setTaken] = useState<Set<string>>(new Set());
  const days = useMemo(
    () =>
      initialDays
        .map((day) => ({ ...day, slots: day.slots.filter((slot) => !taken.has(slot)) }))
        .filter((day) => day.slots.length > 0),
    [initialDays, taken],
  );
  const [date, setDate] = useState(initialDays[0]?.date ?? "");
  const [slot, setSlot] = useState("");
  const [step, setStep] = useState(1);
  const [slotError, setSlotError] = useState("");
  const [draft, setDraft] = useState({ name: "", email: "", company: "", notes: "" });
  // The visitor's zone is only known in the browser. Read it after mount so
  // the server and first client render agree.
  const [zone, setZone] = useState("");
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const timesRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      setZone(Intl.DateTimeFormat().resolvedOptions().timeZone ?? "");
    } catch {
      /* Leave the zone unknown. */
    }
  }, []);

  useEffect(() => {
    if (state.status === "ok") successRef.current?.focus();
    if (state.status !== "error") return;
    if (state.takenSlot) {
      const lost = state.takenSlot;
      setTaken((current) => new Set(current).add(lost));
      setSlot("");
      setStep(1);
    } else if (state.fieldErrors?.slot) {
      setStep(1);
    } else {
      setStep(2);
    }
    requestAnimationFrame(() => {
      const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      (invalid ?? formRef.current?.querySelector<HTMLElement>('[role="alert"]'))?.focus();
    });
  }, [state]);

  // Keep the selected day valid as slots disappear.
  const activeDay = days.find((day) => day.date === date) ?? days[0];

  const showLocal = zone !== "" && zone !== BOOKING.timeZone;
  const localTime = (iso: string) =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: zone,
    }).format(new Date(iso));

  function continueToDetails() {
    if (!slot) {
      setSlotError("Choose a time to continue.");
      timesRef.current?.querySelector<HTMLElement>("button")?.focus();
      return;
    }
    setSlotError("");
    setStep(2);
    requestAnimationFrame(() => nameRef.current?.focus());
  }

  if (state.status === "ok") {
    return (
      <div
        className="conversation-form conversation-success"
        role="status"
        tabIndex={-1}
        ref={successRef}
      >
        <span className="success-mark" aria-hidden="true">
          ✓
        </span>
        <span className="studio-label">Your call is booked</span>
        <h2>
          Thank you.
          <br />
          Speak soon.
        </h2>
        {state.slot && (
          <p>
            <strong>{formatSlot(state.slot)}</strong>
            <br />
            {BOOKING.timeZoneLabel}
            {showLocal && ` · ${formatSlot(state.slot, zone)} your time`}
          </p>
        )}
        <p>
          A confirmation is on its way to your inbox, and we’ll follow with a
          calendar invitation and the call link.
        </p>
        <a href={`mailto:${site.email}`} className="text-link">
          {site.email} <Arrow diagonal />
        </a>
      </div>
    );
  }

  if (!activeDay) {
    return (
      <div className="conversation-form conversation-success">
        <span className="studio-label">No times open</span>
        <h2>We’re fully booked for now.</h2>
        <p>
          Email us and we’ll find a time that works, usually within one
          working day.
        </p>
        <a href={`mailto:${site.email}`} className="text-link">
          {site.email} <Arrow diagonal />
        </a>
      </div>
    );
  }

  const fieldError = (key: "name" | "email" | "company" | "notes") => state.fieldErrors?.[key];
  const currentSlotError = slotError || state.fieldErrors?.slot;

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      className="conversation-form"
      onSubmit={(event) => {
        if (step === 1) {
          event.preventDefault();
          continueToDetails();
        }
      }}
    >
      <div className="conversation-progress" aria-label={`Step ${step} of 2`}>
        <span aria-current={step === 1 ? "step" : undefined}>
          <span>{step === 2 ? "✓" : "01"}</span>Choose a time
        </span>
        <span className="progress-line" aria-hidden="true" />
        <span aria-current={step === 2 ? "step" : undefined} data-upcoming={step === 1}>
          <span>02</span>Your details
        </span>
      </div>
      {state.status === "error" && state.message && (
        <p className="conversation-error" role="alert" tabIndex={-1}>
          {state.message}
        </p>
      )}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="slot" value={slot} />
      <input type="hidden" name="timezone" value={zone} />

      <fieldset disabled={pending} hidden={step !== 1} className="conversation-step">
        <legend className="sr-only">Step 1: Choose a time</legend>
        <h3>When suits you?</h3>
        <p className="conversation-description">
          {BOOKING.durationMinutes}-minute slots, Monday to Friday.
        </p>

        <div className="booking-days" role="group" aria-label="Day">
          {days.map((day) => (
            <button
              key={day.date}
              type="button"
              aria-pressed={day.date === activeDay.date}
              aria-label={`${dayLabel(day.date, true)}, ${day.slots.length} times available`}
              onClick={() => setDate(day.date)}
            >
              {dayLabel(day.date)}
            </button>
          ))}
        </div>

        <div
          ref={timesRef}
          className="booking-times"
          data-invalid={!!currentSlotError && !slot}
          role="group"
          aria-label={`Times on ${dayLabel(activeDay.date, true)}, ${BOOKING.timeZoneLabel}`}
          aria-describedby={`${id}-slot-hint`}
        >
          {activeDay.slots.map((iso) => (
            <button
              key={iso}
              type="button"
              aria-pressed={slot === iso}
              onClick={() => {
                setSlot(iso);
                setSlotError("");
              }}
            >
              {slotTime(iso)}
              {showLocal && <span>{localTime(iso)} yours</span>}
            </button>
          ))}
        </div>
        <p
          id={`${id}-slot-hint`}
          className={currentSlotError ? "conversation-field-error" : "conversation-hint"}
          role={currentSlotError ? "alert" : undefined}
        >
          {currentSlotError ||
            (slot
              ? `${formatSlot(slot)} · ${BOOKING.timeZoneLabel}`
              : `Times shown in ${BOOKING.timeZoneLabel}${showLocal ? ", with your local time beneath" : ""}.`)}
        </p>

        <div className="conversation-actions">
          <span>Free. No commitment.</span>
          <button type="button" className="btn btn-primary" onClick={continueToDetails}>
            Continue <Arrow />
          </button>
        </div>
      </fieldset>

      <fieldset disabled={pending} hidden={step !== 2} className="conversation-step">
        <legend className="sr-only">Step 2: Your details</legend>
        <h3>And who are we speaking with?</h3>
        <p className="conversation-description">
          {slot ? `${formatSlot(slot)} · ${BOOKING.timeZoneLabel}` : "Choose a time first."}
        </p>
        <div className="conversation-fields">
          {(["name", "email", "company"] as const).map((key) => (
            <div key={key}>
              <label htmlFor={`${id}-${key}`}>
                {key === "name" ? "Your name" : key === "email" ? "Email address" : "Company"}
                {key === "company" && <span> (optional)</span>}
              </label>
              <input
                ref={key === "name" ? nameRef : undefined}
                id={`${id}-${key}`}
                name={key}
                type={key === "email" ? "email" : "text"}
                required={key !== "company"}
                maxLength={key === "name" ? 120 : key === "email" ? 200 : 160}
                autoComplete={key === "company" ? "organization" : key}
                placeholder={
                  key === "name" ? "Full name" : key === "email" ? "you@company.com" : "Your business"
                }
                value={draft[key]}
                onChange={(event) => setDraft({ ...draft, [key]: event.target.value })}
                aria-invalid={!!fieldError(key)}
                aria-describedby={fieldError(key) ? `${id}-${key}-error` : undefined}
              />
              {fieldError(key) && (
                <p id={`${id}-${key}-error`} className="conversation-field-error">
                  {fieldError(key)}
                </p>
              )}
            </div>
          ))}
          <div>
            <label htmlFor={`${id}-notes`}>
              What would you like to talk about? <span>(optional)</span>
            </label>
            <textarea
              id={`${id}-notes`}
              name="notes"
              maxLength={2000}
              placeholder="The task that takes the most time, or anything we should read beforehand…"
              value={draft.notes}
              onChange={(event) => setDraft({ ...draft, notes: event.target.value })}
              aria-invalid={!!fieldError("notes")}
              aria-describedby={fieldError("notes") ? `${id}-notes-error` : undefined}
            />
            {fieldError("notes") && (
              <p id={`${id}-notes-error`} className="conversation-field-error">
                {fieldError("notes")}
              </p>
            )}
          </div>
        </div>
        <div className="conversation-actions">
          <button
            type="button"
            className="conversation-back"
            disabled={pending}
            onClick={() => {
              setStep(1);
              requestAnimationFrame(() =>
                timesRef.current?.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus(),
              );
            }}
          >
            ← Change time
          </button>
          <button type="submit" className="btn btn-primary" disabled={pending || !slot}>
            {pending ? "Booking your call…" : "Book the call"}
            <Arrow />
          </button>
        </div>
        <p className="conversation-hint privacy-note">
          We use your details to reply to you. See our{" "}
          <Link href="/privacy">Privacy Notice</Link>.
        </p>
      </fieldset>
      <div className="conversation-form-footer">
        <span className="status-dot" /> A real conversation with the people who do the work.
      </div>
    </form>
  );
}
