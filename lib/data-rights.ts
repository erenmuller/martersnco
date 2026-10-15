/** The rights listed in the Privacy Notice, shared by the form and its action. */
export const DATA_RIGHTS = [
  "Access my personal data",
  "Correct my personal data",
  "Delete my personal data",
  "Restrict how you use my personal data",
  "Object to processing (including direct marketing)",
  "Receive my data in a portable format",
  "Withdraw my consent",
  "Not be subject to solely automated decisions",
] as const;

export type DataRight = (typeof DATA_RIGHTS)[number];
