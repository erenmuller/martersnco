import type { ReactNode } from "react";
import s from "./legal.module.css";

/** Shared frame for the legal and trust pages. */
export function LegalPage({
  label,
  title,
  meta,
  children,
}: {
  label: string;
  title: string;
  meta?: string;
  children: ReactNode;
}) {
  return (
    <article className={`page ${s.wrap}`}>
      <span className="studio-label">
        <span className="status-dot" />
        {label}
      </span>
      <h1>{title}</h1>
      {meta && <p className={s.meta}>{meta}</p>}
      <div className={s.body}>{children}</div>
    </article>
  );
}

export function LegalTable({
  head,
  rows,
}: {
  head: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className={s.tableWrap}>
      <table>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A fact the firm still has to supply. Deliberately visible. */
export function Placeholder({ children }: { children: ReactNode }) {
  return <span className={s.placeholder}>[{children}]</span>;
}
