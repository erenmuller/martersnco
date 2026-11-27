import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import { LegalPage, LegalTable } from "../_components/Legal";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Notice",
  description: `The cookies the ${site.name} website sets, what they do and how to change your choice.`,
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <LegalPage
      label="Legal / Cookies"
      title="Cookie Notice"
      meta="Last updated 14 September 2026"
    >
      <p>
        Cookies are small files a website stores in your browser. This site
        sets only the cookies below. Only essential cookies run before you
        choose. This site does not currently set any analytics or advertising
        cookies, and if we add any they will stay off until you consent.
      </p>

      <h2>Cookies we set</h2>
      <LegalTable
        head={["Name", "Purpose", "Duration", "Essential"]}
        rows={[
          [
            "marters_consent",
            "Remembers your cookie choice.",
            "6 months",
            "Yes",
          ],
          [
            "sb-…-auth-token (and numbered parts, such as .0 and .1)",
            "Keeps you signed in to the client portal. Set only when you sign in.",
            "Until you sign out, and no longer than 400 days",
            "Yes",
          ],
          [
            "sb-…-auth-token-code-verifier",
            "Completes a secure sign-in, invitation or password reset. Set only during those flows.",
            "Short-lived; removed when the flow finishes",
            "Yes",
          ],
        ]}
      />

      <h2>Your choice</h2>
      <p>
        You can accept all cookies, reject non-essential ones, or choose in
        settings. Change your choice at any time:{" "}
        <CookieSettingsButton />.
      </p>

      <h2>More information</h2>
      <p>
        See our <Link href="/privacy">Privacy Policy</Link>, or write to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
