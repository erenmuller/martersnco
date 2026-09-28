import "server-only";
import { BOOKING, formatSlot } from "@/lib/booking";
import { site } from "@/lib/site";

/**
 * The two messages a booking sends: a notice to the team, and a confirmation
 * to the person who booked. Same palette and table layout as onboarding.ts.
 */

const INK = "#14243c";
const INK_SOFT = "#3f4756";
const INK_MUTE = "#63697a";
const GROUND = "#f6f5f0";
const PAPER = "#ffffff";
const RULE = "#e0ddd2";
const BRASS = "#8a6a2f";

const SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const SERIF = "Georgia, 'Times New Roman', Times, serif";

export interface BookingEmailInput {
  startsAt: string;
  name: string;
  email: string;
  company?: string | null;
  notes?: string | null;
  /** The visitor's IANA zone, when their browser reported one. */
  timezone?: string | null;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** A time zone string is only shown when Intl accepts it. */
function validZone(zone?: string | null): string | null {
  if (!zone) return null;
  try {
    new Intl.DateTimeFormat("en-GB", { timeZone: zone });
    return zone;
  } catch {
    return null;
  }
}

/** Their local time too, when it differs from Dubai. */
function visitorTime(input: BookingEmailInput): string | null {
  const zone = validZone(input.timezone);
  if (!zone) return null;
  const local = formatSlot(input.startsAt, zone);
  return local === formatSlot(input.startsAt) ? null : `${local} (${zone})`;
}

/** A Google Calendar "add event" link, so the team can hold it in one click. */
function calendarLink(input: BookingEmailInput): string {
  const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const start = new Date(input.startsAt);
  const end = new Date(start.getTime() + BOOKING.durationMinutes * 60_000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${site.name} intro call — ${input.name}${input.company ? ` (${input.company})` : ""}`,
    dates: `${stamp(start)}/${stamp(end)}`,
    details: [
      `Booked via ${site.url}/booking`,
      `Guest: ${input.name} <${input.email}>`,
      input.notes ? `\n${input.notes}` : "",
    ].join("\n"),
    add: input.email,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

function layout(preheader: string, title: string, body: string): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:${GROUND};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${GROUND};">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:540px;">
  <tr><td style="padding:0 0 20px 4px;">
    <span style="font-family:${SERIF};font-size:21px;color:${INK};letter-spacing:0.03em;">Marters <span style="color:${BRASS};">&amp;</span> Co.</span>
  </td></tr>
  <tr><td style="background-color:${PAPER};border:1px solid ${RULE};padding:36px 32px;">
${body}
  </td></tr>
  <tr><td style="padding:22px 4px 0;">
    <p style="margin:0;font-family:${SANS};font-size:12px;line-height:1.6;color:${INK_MUTE};">
      ${escapeHtml(site.legalName)} · ${escapeHtml(site.address.line1)}, ${escapeHtml(site.address.locality)}
    </p>
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

const p = (text: string, extra = "") =>
  `<p style="margin:0 0 16px;font-family:${SANS};font-size:15px;line-height:1.65;color:${INK_SOFT};${extra}">${text}</p>`;

const h1 = (text: string) =>
  `<h1 style="margin:0 0 18px;font-family:${SANS};font-size:26px;line-height:1.25;font-weight:normal;color:${INK};letter-spacing:-0.02em;">${text}</h1>`;

function detailRows(rows: [string, string][]): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 24px;border-top:1px solid ${RULE};">
${rows
  .map(
    ([label, value]) => `  <tr>
    <td style="padding:10px 12px 10px 0;border-bottom:1px solid ${RULE};font-family:${SANS};font-size:13px;color:${INK_MUTE};vertical-align:top;white-space:nowrap;">${escapeHtml(label)}</td>
    <td style="padding:10px 0;border-bottom:1px solid ${RULE};font-family:${SANS};font-size:14px;line-height:1.55;color:${INK};white-space:pre-wrap;">${value}</td>
  </tr>`,
  )
  .join("\n")}
</table>`;
}

/** To the team: who booked, when, and what they want to talk about. */
export function bookingNotificationEmail(input: BookingEmailInput) {
  const when = formatSlot(input.startsAt);
  const theirs = visitorTime(input);
  const calendar = calendarLink(input);
  const subject = `New call booked: ${input.name}${input.company ? ` (${input.company})` : ""} — ${when}`;

  const rows: [string, string][] = [
    ["When", `${escapeHtml(when)}<br><span style="color:${INK_MUTE};font-size:13px;">${BOOKING.timeZoneLabel}</span>`],
    ...(theirs ? ([["Their time", escapeHtml(theirs)]] as [string, string][]) : []),
    ["Name", escapeHtml(input.name)],
    ["Email", `<a href="mailto:${escapeHtml(input.email)}" style="color:${INK};">${escapeHtml(input.email)}</a>`],
    ...(input.company ? ([["Company", escapeHtml(input.company)]] as [string, string][]) : []),
    ...(input.notes ? ([["Notes", escapeHtml(input.notes)]] as [string, string][]) : []),
  ];

  const html = layout(
    `${input.name} booked a ${BOOKING.durationMinutes}-minute call for ${when}.`,
    subject,
    `${h1(`New ${BOOKING.durationMinutes}-minute call booked`)}
${detailRows(rows)}
${p(`Send ${escapeHtml(input.name.split(/\s+/)[0])} a calendar invitation with the call link. Replying to this email goes straight to them.`)}
${p(`<a href="${calendar}" style="color:${INK};font-weight:600;">Add to Google Calendar →</a>`, "margin:0;")}`,
  );

  const text = [
    `New ${BOOKING.durationMinutes}-minute call booked`,
    "",
    `When: ${when} (${BOOKING.timeZoneLabel})`,
    ...(theirs ? [`Their time: ${theirs}`] : []),
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    ...(input.company ? [`Company: ${input.company}`] : []),
    ...(input.notes ? ["", "Notes:", input.notes] : []),
    "",
    "Send them a calendar invitation with the call link. Replying to this email goes straight to them.",
    "",
    `Add to Google Calendar: ${calendar}`,
  ].join("\n");

  return { subject, html, text };
}

/** To the visitor: what they booked and what happens next. */
export function bookingConfirmationEmail(input: BookingEmailInput) {
  const when = formatSlot(input.startsAt);
  const theirs = visitorTime(input);
  const first = input.name.trim().split(/\s+/)[0];
  const subject = `Your call with ${site.name} — ${when}`;

  const rows: [string, string][] = [
    ["When", `${escapeHtml(when)}<br><span style="color:${INK_MUTE};font-size:13px;">${BOOKING.timeZoneLabel}</span>`],
    ...(theirs ? ([["Your time", escapeHtml(theirs)]] as [string, string][]) : []),
    ["Length", `${BOOKING.durationMinutes} minutes`],
  ];

  const html = layout(
    `Your ${BOOKING.durationMinutes}-minute call is booked for ${when}.`,
    subject,
    `${p(`${escapeHtml(first)},`, "margin:0 0 20px;")}
${h1("Your call is booked")}
${p(`Thank you for making time. Here is what we have down:`)}
${detailRows(rows)}
${p(`We will send a calendar invitation with the call link shortly. If the time no longer works, reply to this email and we will find another.`, "margin:0;")}`,
  );

  const text = [
    `${first},`,
    "",
    "Your call is booked.",
    "",
    `When: ${when} (${BOOKING.timeZoneLabel})`,
    ...(theirs ? [`Your time: ${theirs}`] : []),
    `Length: ${BOOKING.durationMinutes} minutes`,
    "",
    "We will send a calendar invitation with the call link shortly. If the time no longer works, reply to this email and we will find another.",
    "",
    `${site.legalName}, ${site.address.line1}, ${site.address.locality}`,
  ].join("\n");

  return { subject, html, text };
}
