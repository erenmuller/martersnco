import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { LegalPage } from "../_components/Legal";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: `Terms for using the ${site.name} website.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      label="Legal / Terms"
      title="Terms of Use"
      meta="These terms cover this website only, not our client contracts."
    >
      <h2>1. Who we are</h2>
      <p>
        This website is run by {site.legalName}, a company registered in the
        DIFC, licence {site.difc.licenceDisplay}, {site.address.line1}, DIFC,
        Dubai, UAE. These terms cover your use of this website only. Work we
        do for clients is governed by separate contracts.
      </p>

      <h2>2. Acceptable use</h2>
      <p>When you use this website you agree not to:</p>
      <ul>
        <li>scrape or harvest its content by automated means;</li>
        <li>attempt to gain unauthorised access to it or to its systems; or</li>
        <li>introduce harmful code or otherwise disrupt it.</li>
      </ul>

      <h2>3. Our content</h2>
      <p>
        The content of this site, and the Marters name and logo, belong to us.
        You may not copy or reuse them without our written permission.
      </p>

      <h2>4. Information on the site</h2>
      <p>
        Information on this site is general. It is not an offer and it is not
        advice for your particular circumstances.
      </p>

      <h2>5. Limitation of liability</h2>
      <p>
        To the extent the law allows, we are not liable for loss arising from
        your use of this website or from relying on its content. Nothing in
        these terms limits liability that cannot be limited by law.
      </p>

      <h2>6. Third-party links</h2>
      <p>
        This site may link to other sites. We do not control them and are not
        responsible for their content or practices.
      </p>

      <h2>7. Privacy</h2>
      <p>
        How we handle personal data is explained in our{" "}
        <Link href="/privacy">Privacy Notice</Link> and{" "}
        <Link href="/cookies">Cookie Notice</Link>.
      </p>

      <h2>8. Governing law and courts</h2>
      <p>
        These terms are governed by the laws of the DIFC. The DIFC Courts have
        jurisdiction over any dispute about them.
      </p>

      <h2>9. Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
