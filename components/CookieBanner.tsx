"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  OPEN_COOKIE_SETTINGS,
  readConsent,
  writeConsent,
  type Consent,
} from "./cookie-consent";
import styles from "./cookie-banner.module.css";

/**
 * Cookie choice. Accept and reject carry equal weight, nothing is pre-ticked,
 * and only essential cookies are set before a choice is made. Analytics, if it
 * is ever added, must read `marters_consent === "all"` before it loads.
 */
export default function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [optional, setOptional] = useState(false);

  useEffect(() => {
    const current = readConsent();
    setOptional(current === "all");
    setOpen(current === null);
    const reopen = () => {
      setOptional(readConsent() === "all");
      setSettings(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
  }, []);

  if (!open) return null;

  function choose(value: Consent) {
    writeConsent(value);
    setOpen(false);
    setSettings(false);
  }

  return (
    <section
      className={styles.banner}
      role="region"
      aria-label="Cookie choices"
    >
      <div className={styles.inner}>
        <p className={styles.text}>
          We use essential cookies to run this site. Non-essential cookies stay
          off unless you accept them. See our{" "}
          <Link href="/cookies">Cookie Notice</Link>.
        </p>

        {settings && (
          <div className={styles.panel}>
            <label className={styles.row}>
              <input type="checkbox" checked disabled />
              <span>
                <strong>Essential</strong>
                Needed to run the site and the client portal. Always on.
              </span>
            </label>
            <label className={styles.row}>
              <input
                type="checkbox"
                checked={optional}
                onChange={(e) => setOptional(e.target.checked)}
              />
              <span>
                <strong>Non-essential</strong>
                Analytics and similar. None is in use today.
              </span>
            </label>
          </div>
        )}

        <div className={styles.actions}>
          <button type="button" onClick={() => choose("all")}>
            Accept all
          </button>
          <button type="button" onClick={() => choose("essential")}>
            Reject non-essential
          </button>
          {settings ? (
            <button
              type="button"
              onClick={() => choose(optional ? "all" : "essential")}
            >
              Save choice
            </button>
          ) : (
            <button type="button" onClick={() => setSettings(true)}>
              Settings
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
