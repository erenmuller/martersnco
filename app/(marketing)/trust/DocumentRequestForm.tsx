"use client";

import { useActionState, useId } from "react";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import { requestableDocuments } from "@/lib/legal";
import { requestDocuments, type DocumentRequestState } from "./actions";
import s from "../_components/legal.module.css";

const initial: DocumentRequestState = { status: "idle" };

export default function DocumentRequestForm() {
  const [state, action, pending] = useActionState(requestDocuments, initial);
  const id = useId();
  const was = state.values;
  const err = (k: keyof NonNullable<DocumentRequestState["fieldErrors"]>) =>
    state.fieldErrors?.[k];

  if (state.status === "ok") {
    return (
      <div className={s.notice} role="status">
        Thank you. We will email the documents to you, usually within one
        working day.
      </div>
    );
  }

  return (
    <form action={action} className={s.form} noValidate>
      {state.status === "error" && state.message && (
        <p className={s.error} role="alert">
          {state.message}
        </p>
      )}
      <div className={s.honeypot} aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <fieldset
        className={s.choices}
        aria-describedby={
          err("documents") ? `${id}-documents-error` : undefined
        }
      >
        <legend>Which documents would you like?</legend>
        {requestableDocuments.map((doc) => (
          <div key={doc.id} className={s.check}>
            <input
              id={`${id}-${doc.id}`}
              type="checkbox"
              name="documents"
              value={doc.id}
              defaultChecked={
                was ? was.documents.includes(doc.id) : doc.id === "policy"
              }
              disabled={pending}
            />
            <label htmlFor={`${id}-${doc.id}`}>
              {doc.label} <span className={s.ref}>{doc.reference}</span>
            </label>
          </div>
        ))}
        {err("documents") && (
          <p id={`${id}-documents-error`} className={s.error}>
            {err("documents")}
          </p>
        )}
      </fieldset>

      {(
        [
          ["name", "Your name", "text", "name", 120],
          ["email", "Work email", "email", "email", 200],
          ["company", "Company", "text", "organization", 160],
        ] as const
      ).map(([key, label, type, autoComplete, max]) => (
        <div key={key}>
          <label htmlFor={`${id}-${key}`}>{label}</label>
          <input
            id={`${id}-${key}`}
            name={key}
            type={type}
            required
            maxLength={max}
            autoComplete={autoComplete}
            defaultValue={was?.[key]}
            disabled={pending}
            aria-invalid={!!err(key)}
          />
          {err(key) && <p className={s.error}>{err(key)}</p>}
        </div>
      ))}
      <div>
        <label htmlFor={`${id}-note`}>Anything we should know (optional)</label>
        <textarea
          id={`${id}-note`}
          name="note"
          maxLength={1000}
          defaultValue={was?.note}
          disabled={pending}
          aria-invalid={!!err("note")}
        />
        {err("note") && <p className={s.error}>{err("note")}</p>}
      </div>

      <div>
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Sending…" : "Request documents"} <Arrow />
        </button>
        <p className="conversation-hint" style={{ marginTop: "0.75rem" }}>
          We use your details only to answer this request. See our{" "}
          <Link href="/privacy" className="text-link">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
