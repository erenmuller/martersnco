import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { LegalPage, LegalTable } from "../_components/Legal";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Notice",
  description: `How ${site.legalName} collects, uses and protects personal data, and how to exercise your rights.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Legal / Privacy"
      title="Privacy Notice"
      meta="Version 1.0 · Effective 14 September 2026 · Last updated 14 September 2026"
    >
      <h2>1. Who we are</h2>
      <p>
        {site.legalName} is a company registered in the Dubai International
        Financial Centre (DIFC), licence number {site.difc.licenceDisplay}.
        Our registered office is {site.address.line1}, DIFC, Dubai, UAE.
        Contact us about data protection at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <p>
        We follow DIFC Data Protection Law No. 5 of 2020 and, where it
        applies, the UAE Personal Data Protection Law (Federal Decree-Law 45 of
        2021).
      </p>

      <h2>2. Our two roles</h2>
      <p>
        We are the <strong>controller</strong> for our own data: website
        visitors, enquirers, prospective clients, client contacts, staff, job
        applicants and suppliers.
      </p>
      <p>
        We are a <strong>processor</strong> for data our clients load into
        systems we run for them. For that data the client is the controller,
        and requests should go to them.
      </p>

      <h2>3. What we collect and why</h2>
      <LegalTable
        head={["People", "Data", "Purpose", "Lawful basis"]}
        rows={[
          [
            "Website visitors",
            "Contact form entries, IP address, browser data",
            "Answer messages, keep the site secure",
            "Legitimate interests; consent for non-essential cookies",
          ],
          [
            "Prospective clients",
            "Name, job title, company, email, phone, conversation notes",
            "Reply to enquiries, prepare proposals",
            "Legitimate interests",
          ],
          [
            "Client contacts",
            "Name, title, work contact details, contract and billing records",
            "Deliver and invoice our services",
            "Contract; legal obligation",
          ],
          [
            "Job applicants",
            "CV, contact details, interview notes",
            "Assess applications",
            "Steps before a contract",
          ],
        ]}
      />

      <h2>4. Special category data</h2>
      <p>
        We do not seek special category data, such as health, religion or
        biometric data.
      </p>

      <h2>5. Sharing</h2>
      <p>We never sell personal data. We share it with:</p>
      <ul>
        <li>
          sub-processors that help us run our services (see{" "}
          <Link href="/trust#sub-processors">Trust &amp; Security</Link>);
        </li>
        <li>professional advisers;</li>
        <li>authorities, when the law requires it; and</li>
        <li>a buyer of our business, under the same protections.</li>
      </ul>

      <h2>6. International transfers</h2>
      <p>
        Systems we host for clients run in the UAE. Some providers process data
        in the USA, the EU or the UK. Transfers outside the DIFC are made to
        jurisdictions the DIFC recognises as adequate, or under the DIFC
        Commissioner of Data Protection’s standard data protection clauses
        (Article 27(2)(c)).
      </p>

      <h2>7. Retention</h2>
      <p>
        We keep data for 30 days after it is no longer needed for its purpose,
        unless the law or a contract requires longer. Then we delete or
        anonymise it.
      </p>

      <h2>8. Security</h2>
      <p>
        We protect data with encryption, access controls, audit logs and
        regular backups. The details are on our{" "}
        <Link href="/trust">Trust &amp; Security</Link> page.
      </p>

      <h2>9. Your rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>access your personal data;</li>
        <li>have it corrected;</li>
        <li>have it deleted;</li>
        <li>restrict how we use it;</li>
        <li>
          object, including to direct marketing and to processing based on
          legitimate interests;
        </li>
        <li>receive it in a portable format;</li>
        <li>withdraw consent; and</li>
        <li>not be subject to decisions based solely on automated processing.</li>
      </ul>
      <p>
        We reply within two weeks, free of charge. Use the{" "}
        <Link href="/data-rights">Your Data Rights</Link> page to make a
        request.
      </p>

      <h2>10. Complaints</h2>
      <p>
        You can complain to the Commissioner of Data Protection, DIFC
        Authority. We would be glad to try to resolve it with you first.
      </p>

      <h2>11. Changes to this notice</h2>
      <p>
        If we change this notice we will update the date at the top of this
        page. Last updated: 14 September 2026.
      </p>
    </LegalPage>
  );
}
