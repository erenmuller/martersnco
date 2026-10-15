"use client";

import { useActionState, useId, useState } from "react";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import { DATA_RIGHTS } from "@/lib/data-rights";
import { submitDataRightsRequest, type DataRightsState } from "./actions";
import s from "../_components/legal.module.css";

const initial: DataRightsState = { status: "idle" };

export default function DataRightsForm() {
  const [state, action, pending] = useActionState(submitDataRightsRequest, initial);
  const [leases, setLeases] = useState(false);
  const id = useId();
  const err = (k: keyof NonNullable<DataRightsState["fieldErrors"]>) =>
    state.fieldErrors?.[k];

  if (state.status === "ok") {
    return (
      <div className={s.notice} role="status">
        Thank you. We have your request and will reply within two weeks, free
        of charge.
      </div>
    );
  }

  return (
    <form action={action} className={s.form} noValidate>
      {state.status === "error" && state.message && (
        <p className={s.error} role="alert">{state.message}</p>
      )}
      <div className={s.honeypot} aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor={`${id}-name`}>Your name</label>
        <input id={`${id}-name`} name="name" type="text" required maxLength={120} autoComplete="name" disabled={pending} aria-invalid={!!err("name")} />
        {err("name") && <p className={s.error}>{err("name")}</p>}
      </div>
      <div>
        <label htmlFor={`${id}-email`}>Email address</label>
        <input id={`${id}-email`} name="email" type="email" required maxLength={200} autoComplete="email" disabled={pending} aria-invalid={!!err("email")} />
        {err("email") && <p className={s.error}>{err("email")}</p>}
      </div>
      <div>
        <label htmlFor={`${id}-right`}>The right you want to exercise</label>
        <select id={`${id}-right`} name="right" required defaultValue="" disabled={pending} aria-invalid={!!err("right")}>
          <option value="" disabled>Choose a right</option>
          {DATA_RIGHTS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        {err("right") && <p className={s.error}>{err("right")}</p>}
      </div>
      <div>
        <label htmlFor={`${id}-details`}>Details</label>
        <textarea id={`${id}-details`} name="details" maxLength={3000} disabled={pending} />
        {err("details") && <p className={s.error}>{err("details")}</p>}
      </div>
      <div className={s.check}>
        <input
          id={`${id}-leases`}
          type="checkbox"
          name="leases"
          value="yes"
          checked={leases}
          onChange={(e) => setLeases(e.target.checked)}
          disabled={pending}
        />
        <label htmlFor={`${id}-leases`}>
          This request is about a business center I lease from.
        </label>
      </div>
      {leases && (
        <div>
          <label htmlFor={`${id}-center`}>Which business center?</label>
          <input id={`${id}-center`} name="businessCenter" type="text" maxLength={160} disabled={pending} aria-invalid={!!err("businessCenter")} />
          {err("businessCenter") && <p className={s.error}>{err("businessCenter")}</p>}
        </div>
      )}

      <div>
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Sending…" : "Send request"} <Arrow />
        </button>
        <p className="conversation-hint" style={{ marginTop: "0.75rem" }}>
          We use your details to reply to you. See our{" "}
          <Link href="/privacy" className="text-link">Privacy Notice</Link>.
        </p>
      </div>
    </form>
  );
}
