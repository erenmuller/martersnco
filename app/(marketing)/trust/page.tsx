import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { legalDocuments, requestableDocuments } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";
import { LegalPage, LegalTable } from "../_components/Legal";
import DocumentRequestForm from "./DocumentRequestForm";
import s from "../_components/legal.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Trust & Security",
  description:
    "How Marters & Co. hosts, secures and handles client data, including how we use AI. Request our Data Protection Policy and Data Processing Agreement.",
  path: "/trust",
});

export default function TrustPage() {
  return (
    <LegalPage
      label="Trust / Security"
      title="Trust & Security"
      meta="For clients evaluating us. Under the DIFC Data Protection Law."
    >
      <p>
        This page sums up how we protect the data our clients keep in our
        property management platform. The Data Processing Agreement every client
        signs governs it in full; you can{" "}
        <a href="#documents">request it below</a>.
      </p>

      <h2>Hosting</h2>
      <p>
        Our platform runs on Amazon Web Services in the UAE, in the AWS Middle
        East (UAE) Region, backups included. Client data leaves the UAE only for
        the AI features a client switches on, when an email reaches its
        recipient, when the client’s users work from abroad, or with the
        client’s written consent.
      </p>

      <h2>Who can see client data</h2>
      <p>
        Only the named members of our technical team. They see its content only
        when the client asks or allows it, or to protect it in an emergency,
        which we report to the client within 24 hours. No one else at Marters
        can, directors and co-founders included. Every access is recorded: in
        the client’s own activity log in the platform, or in our access
        register.
      </p>

      <h2>Security</h2>
      <ul>
        <li>
          Encryption in transit (TLS 1.2 or higher) and at rest (AES-256),
          backups included.
        </li>
        <li>Two-step sign-in for our team and for client administrators.</li>
        <li>
          Each client’s data kept apart by the database itself, and each user
          limited to what their role may see.
        </li>
        <li>An activity log that can only be added to, never changed.</li>
        <li>
          Backups every day, kept in the UAE and restored in a test every
          quarter.
        </li>
        <li>
          Company-managed devices with full-disk encryption; no client data on
          personal devices or in any AI tool outside the platform.
        </li>
        <li>
          Software developed and tested with made-up data only, and every change
          reviewed and tested before release.
        </li>
      </ul>

      <h2>AI and your data</h2>
      <ul>
        <li>
          Each AI feature is off until the client switches it on, and the client
          can switch it off at any time.
        </li>
        <li>
          We never use client data to train AI models, ours or anyone else’s. AI
          providers are listed sub-processors, under terms that forbid training.
        </li>
        <li>
          The assistant acts only as the person asking and reads only what their
          role may see. It never sends an ID number, a bank detail or a
          document’s file.
        </li>
        <li>
          Contract drafting sends placeholders, never names, amounts or dates.
        </li>
        <li>
          AI never approves, signs or sends anything, or decides an amount: a
          person confirms every action it proposes.
        </li>
      </ul>

      <h2>Ownership</h2>
      <p>Clients own their data. Marters owns its platform software.</p>

      <h2>End of contract</h2>
      <p>
        We return a client’s data within 30 days, in a common machine-readable
        format with files in their original format. We then delete it within 30
        days, and from backups within 90 days, and confirm the deletion in
        writing.
      </p>

      <h2>Breach response</h2>
      <p>
        We tell an affected client within 24 hours of becoming aware of a
        breach, and give a first written report within 72 hours, updated as the
        investigation goes on.
      </p>

      <h2 id="sub-processors">Sub-processors</h2>
      <LegalTable
        head={["Provider", "Purpose", "Data location", "Keeps client data"]}
        rows={[
          [
            "Amazon Web Services",
            "Hosting: servers, database, file storage and backups",
            "UAE (AWS Middle East (UAE) Region)",
            "For the contract, then as above",
          ],
          [
            "Amazon Simple Email Service",
            "Sending the platform’s emails",
            "UAE (AWS Middle East (UAE) Region)",
            "Only as long as delivering each email needs",
          ],
          [
            "OpenAI",
            "AI features a client switches on, and talking to the assistant",
            "United States",
            "Up to 30 days, to detect misuse. Never used for training",
          ],
          [
            "Anthropic",
            "AI features, where a client’s order names it",
            "United States",
            "Up to 30 days, to detect misuse. Never used for training",
          ],
          [
            "Fasthosts",
            "Our own email: only what a client sends us",
            "United Kingdom",
            "As our Privacy Policy says",
          ],
        ]}
      />
      <p>
        Clients are told 30 days before any change to this list and can object.
      </p>

      <h2 id="documents">Our data protection documents</h2>
      <p>
        Our Privacy Policy is public. Our internal Data Protection Policy and
        the Data Processing Agreement every client signs are sent on request, to
        clients and to businesses considering working with us.
      </p>
      <div className={s.docs}>
        <div>
          <div>
            <strong>
              {legalDocuments.privacy.title}
              <span className={s.ref}>{legalDocuments.privacy.reference}</span>
            </strong>
            <p>
              How we collect, use and protect personal data, and your rights
              over it.
            </p>
          </div>
          <Link href="/privacy">Read it</Link>
        </div>
        {requestableDocuments.map((doc) => (
          <div key={doc.id}>
            <div>
              <strong>
                {doc.label}
                <span className={s.ref}>{doc.reference}</span>
              </strong>
              <p>{doc.description}</p>
            </div>
            <em>On request</em>
          </div>
        ))}
      </div>
      <DocumentRequestForm />

      <h2>Report a security issue</h2>
      <p>
        Send security reports to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>. We ask reporters not
        to access or change other people’s data.
      </p>

      <p>
        See also our <Link href="/privacy">Privacy Policy</Link> and{" "}
        <Link href="/data-rights">Your Data Rights</Link>.
      </p>
    </LegalPage>
  );
}
