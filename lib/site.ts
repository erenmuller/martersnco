/** Single source of truth for firm details used across metadata and pages. */

const contactPhoneDisplay =
  process.env.NEXT_PUBLIC_PHONE_DISPLAY?.trim() || null;
const contactPhoneE164 = process.env.NEXT_PUBLIC_PHONE_E164?.trim() || null;
const difcLicenceNumber =
  process.env.NEXT_PUBLIC_DIFC_LICENCE?.trim() || "CL14351";
const legalName =
  process.env.NEXT_PUBLIC_LEGAL_NAME?.trim() ||
  "Marters & Co. Applied Intelligence Ltd.";
// An env var that is present but blank must fall back like a missing one, or
// `new URL(site.url)` in the root layout throws and the whole build fails.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
  "https://martersandco.com";

export const site = {
  name: "Marters & Co.",
  legalName,
  tagline: "Boutique AI consultancy & implementation",
  description:
    "AI and automation consultancy in Dubai. We automate repetitive tasks, connect systems and build practical AI tools for businesses.",
  url: siteUrl,
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    "hello@martersandco.com",
  // Phone is optional until the real business number is configured. A missing
  // number is preferable to publishing a plausible-looking placeholder.
  phoneDisplay: contactPhoneDisplay,
  phoneE164: contactPhoneE164,
  whatsappNumber: "971588100447",
  whatsappDisplay: "+971 58 810 0447",
  founded: "2026",
  address: {
    line1: "Innovation One, Zaa'beel Second",
    line2: "Dubai International Financial Centre",
    locality: "Dubai",
    country: "AE",
    countryName: "United Arab Emirates",
    /** As on the DIFC commercial licence. Used by the legal pages. */
    registeredOffice:
      "Office IH-00-01-03-OF-05, Level 3, Innovation One, Dubai International Financial Centre, Dubai, United Arab Emirates",
  },
  difc: {
    /** Set to the number printed on the firm's DIFC commercial licence. */
    licenceNumber: difcLicenceNumber,
    licenceDisplay: difcLicenceNumber,
    registry: "DIFC Registrar of Companies",
  },
} as const;

/** Legal and trust pages, linked from the footer and from each other. */
export const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookie Notice" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/trust", label: "Trust & Security" },
  { href: "/data-rights", label: "Your Data Rights" },
] as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/approach", label: "How we work" },
  { href: "/about", label: "The firm" },
] as const;
