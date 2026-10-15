"use client";

import { OPEN_COOKIE_SETTINGS } from "./cookie-consent";

/** Reopens the cookie banner's settings panel. Used in the footer and the Cookie Notice. */
export default function CookieSettingsButton({
  className,
  children = "Cookie settings",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className={className ?? "text-link"}
      style={className ? undefined : { font: "inherit", cursor: "pointer" }}
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
    >
      {children}
    </button>
  );
}
