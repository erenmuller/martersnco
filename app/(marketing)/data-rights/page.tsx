import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { LegalPage } from "../_components/Legal";
import DataRightsForm from "./DataRightsForm";

export const metadata: Metadata = pageMetadata({
  title: "Your Data Rights",
  description: `Ask ${site.name} to access, correct or delete your personal data, or exercise any other data protection right.`,
  path: "/data-rights",
});

export default function DataRightsPage() {
  return (
    <LegalPage
      label="Legal / Your data"
      title="Your Data Rights"
      meta="No account or sign-in needed. Free of charge."
    >
      <p>
        Use this form to exercise any right described in our{" "}
        <Link href="/privacy">Privacy Notice</Link>. We reply within two weeks.
      </p>
      <p>
        If your data is held in a system we run for a client, that client is
        the controller and we will pass your request to them.
      </p>

      <DataRightsForm />

      <h2>Other ways to reach us</h2>
      <ul>
        <li>
          Email: <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
        <li>
          Post: {site.legalName}, {site.address.line1}, DIFC, Dubai, UAE
        </li>
      </ul>
    </LegalPage>
  );
}
