import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { LegalPage, LegalTable, Placeholder } from "../_components/Legal";

export const metadata: Metadata = pageMetadata({
  title: "Trust & Security",
  description:
    "How Marters & Co. hosts, secures and handles client data, including how we use AI.",
  path: "/trust",
});

export default function TrustPage() {
  return (
    <LegalPage
      label="Trust / Security"
      title="Trust & Security"
      meta="For clients evaluating us."
    >
      <h2>Hosting</h2>
      <p>
        Systems we host for clients run on cloud infrastructure in the UAE.
        Client data does not leave the UAE without the client’s written
        agreement, except to the listed sub-processors.
      </p>

      <h2>Security</h2>
      <ul>
        <li>Encryption in transit (TLS) and at rest, including backups.</li>
        <li>
          Multi-factor sign-in for our staff and for client administrators.
        </li>
        <li>Role-based access.</li>
        <li>Each client’s data kept separate.</li>
        <li>Audit logs.</li>
        <li>Secure data intake only, never unsecured email.</li>
        <li>Security testing before launch.</li>
        <li>Regular backups.</li>
      </ul>

      <h2>AI and your data</h2>
      <ul>
        <li>
          We never use client data to train AI models, ours or anyone else’s.
        </li>
        <li>
          AI providers are listed sub-processors, under terms that forbid
          training.
        </li>
        <li>We send AI only the data a task needs.</li>
        <li>
          In our property management software, contract drafting sends
          placeholders, never names, ID numbers or figures.
        </li>
        <li>A person reviews anything with legal or financial effect.</li>
      </ul>

      <h2>Ownership</h2>
      <p>
        Clients own their data and can export it at any time. Marters owns its
        software.
      </p>

      <h2>End of contract</h2>
      <p>
        Clients have 30 days to export their data, then we delete it and
        confirm in writing. Backups expire within a further 30 days.
      </p>

      <h2>Breach response</h2>
      <p>
        We tell affected clients without undue delay and within 72 hours.
      </p>

      <h2>Data processing agreement</h2>
      <p>
        Every client signs one. It is available on request from{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2 id="sub-processors">Sub-processors</h2>
      <LegalTable
        head={["Provider", "Purpose", "Data location", "Safeguard"]}
        rows={[
          [
            <Placeholder key="a">Cloud hosting provider, UAE region</Placeholder>,
            <Placeholder key="b">Purpose</Placeholder>,
            <Placeholder key="c">Data location</Placeholder>,
            <Placeholder key="d">Safeguard</Placeholder>,
          ],
          [
            <Placeholder key="a">Email delivery provider</Placeholder>,
            <Placeholder key="b">Purpose</Placeholder>,
            <Placeholder key="c">Data location</Placeholder>,
            <Placeholder key="d">Safeguard</Placeholder>,
          ],
          [
            <Placeholder key="a">AI model provider</Placeholder>,
            <Placeholder key="b">Purpose</Placeholder>,
            <Placeholder key="c">Data location</Placeholder>,
            <Placeholder key="d">Safeguard</Placeholder>,
          ],
          [
            <Placeholder key="a">
              Google Workspace, internal email and documents
            </Placeholder>,
            <Placeholder key="b">Purpose</Placeholder>,
            <Placeholder key="c">Data location</Placeholder>,
            <Placeholder key="d">Safeguard</Placeholder>,
          ],
        ]}
      />
      <p>
        Clients are told before any change to this list and can object.
      </p>

      <h2>Report a security issue</h2>
      <p>
        Send security reports to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>. We ask reporters not
        to access or change other people’s data.
      </p>

      <p>
        See also our <Link href="/privacy">Privacy Notice</Link>.
      </p>
    </LegalPage>
  );
}
