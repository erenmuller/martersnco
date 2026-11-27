/**
 * The firm's data protection documents. The Privacy Policy is public, on
 * /privacy; the other two are sent on request from /trust. The PDFs are built
 * from the sources kept with the company's records: when a document changes,
 * change its version and date here and its page with it.
 */
export const legalDocuments = {
  privacy: {
    title: "Privacy Policy",
    reference: "MC-POL-002",
    version: "1.0",
    effective: "1 November 2026",
    pdf: "/legal/Marters-Privacy-Policy-v1.0.pdf",
  },
  policy: {
    title: "Data Protection Policy",
    reference: "MC-POL-001",
    version: "1.0",
    effective: "1 November 2026",
  },
  dpa: {
    title: "Data Processing Agreement",
    reference: "MC-DPA-001",
    version: "1.0",
    effective: "1 November 2026",
  },
} as const;

/** The documents a visitor may request, in the order the form offers them. */
export const requestableDocuments = [
  {
    id: "policy",
    label: "Data Protection Policy",
    reference: legalDocuments.policy.reference,
    description:
      "The rules everyone at Marters follows to protect the data we hold.",
  },
  {
    id: "dpa",
    label: "Data Processing Agreement",
    reference: legalDocuments.dpa.reference,
    description:
      "The terms every client signs for the data it keeps in our platform.",
  },
] as const;

export type RequestableDocument = (typeof requestableDocuments)[number]["id"];
