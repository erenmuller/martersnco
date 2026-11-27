import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { legalDocuments } from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";
import { LegalPage, LegalTable } from "../_components/Legal";

const doc = legalDocuments.privacy;

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.legalName} collects, uses and protects personal data, and the rights you have over it.`,
  path: "/privacy",
});

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Legal / Privacy"
      title="Privacy Policy"
      meta={`${doc.reference} · Version ${doc.version} · Effective ${doc.effective}`}
    >
      <p>
        How we collect, use and protect personal data, and the rights you have
        over it. <a href={doc.pdf}>Download it as a PDF</a>.
      </p>
      <ul>
        <li>
          <strong>We collect only what we need</strong> to run our services, the
          platform and our business.
        </li>
        <li>
          <strong>
            What a business center keeps in our platform is the center’s.
          </strong>{" "}
          We process it only on its instructions.
        </li>
        <li>
          <strong>Platform data is stored in the UAE, encrypted.</strong> AI
          features a center switches on use providers in the United States.
        </li>
        <li>
          <strong>Never sold</strong>, never used for advertising, and never
          used to train AI models.
        </li>
        <li>
          <strong>AI never decides on its own.</strong> A person confirms every
          action it proposes.
        </li>
        <li>
          <strong>See, correct or delete your data</strong> through{" "}
          <Link href="/data-rights">Your Data Rights</Link>, or write to {mail}.
        </li>
      </ul>

      <h2>1. Who we are</h2>
      <p>
        {site.legalName} (“Marters”, “we”, “us”) is a company incorporated in
        the Dubai International Financial Centre (DIFC), licence number{" "}
        {site.difc.licenceDisplay}, with its registered office at{" "}
        {site.address.registeredOffice}. We help businesses with AI, automation
        and systems integration, and we make Marters Property Management, a
        platform business centers use to run their properties, clients, leases,
        contracts, invoicing, reception, meeting rooms, service requests and
        client portal.
      </p>
      <p>
        For the personal data this policy describes, we are the controller, and
        we are subject to the DIFC Data Protection Law (DIFC Law No. 5 of 2020,
        as amended). You can reach us about anything in this policy at {mail}.
      </p>

      <h2>2. What this policy covers, and what it does not</h2>
      <p>This policy covers personal data we hold for our own purposes:</p>
      <ul>
        <li>about people who visit our website or contact us;</li>
        <li>
          about people at the businesses we work with or may work with, such as
          our clients, business centers, partners and suppliers; and
        </li>
        <li>
          about people who sign in to our platform or to the client portal on
          our website: their account, their sign-ins and how they are used.
        </li>
      </ul>
      <p>
        <strong>
          What a business center keeps in our platform belongs to that center.
        </strong>{" "}
        This covers its records about its own clients, tenants, contacts,
        visitors, leads and staff, the files it uploads, the emails it sends
        through the platform, and conversations with the platform’s assistant.
        The center is the controller of that data, and we process it only on the
        center’s instructions, as its processor, under a data processing
        agreement. The center’s own privacy notice explains how it uses that
        data. If you have a question about it, ask the center, and we will help
        it answer. Section 5 also describes how the platform’s AI features
        handle it.
      </p>

      <h2>3. The personal data we collect</h2>
      <LegalTable
        head={["Source", "What we collect"]}
        rows={[
          [
            "What you give us",
            "Your name, job title, company, email address and phone number; what you send us by email, WhatsApp or the forms on our website: an enquiry (with your company’s size and your message), a call you book (its time, your time zone and any notes) or a request about your data; and, if your company is our customer, its contract and billing details and the documents and requests we exchange in our client portal.",
          ],
          [
            "When you use the platform or our client portal",
            "Your account (name, email address, phone, role and organisation); your sign-ins (when, and from which IP address and browser); your two-step sign-in set-up (its secret is encrypted, and we never see or set your password); and service statistics: counts, timings, costs and errors, never the content of what you keep in the platform.",
          ],
          [
            "When you visit our website",
            "Technical data your browser sends, such as your IP address, browser type and the pages you visit, kept in our hosting provider’s server logs. When you send a form, a keyed fingerprint of your IP address and email address, which cannot be turned back into either, so that a form cannot be sent too often.",
          ],
          [
            "From others",
            "Your account details, when your employer or a business center creates your account or invites you; and business contact details from public sources such as company registries and professional networks.",
          ],
        ]}
      />

      <h2>4. Why we use it, and on what basis</h2>
      <LegalTable
        head={["Purpose", "Legal basis"]}
        rows={[
          [
            "Providing our services, the platform, our client portal, your account and support",
            "Performing our contract with you or your organisation",
          ],
          [
            "Keeping the platform secure: sign-in checks, two-step sign-in, security records, preventing misuse",
            "Our legitimate interests, and our legal obligations",
          ],
          [
            "Answering enquiries and managing our relationships with businesses",
            "Our legitimate interests",
          ],
          [
            "Invoicing and keeping our accounts",
            "Performing our contract, and our legal obligations",
          ],
          [
            "Improving the platform from service statistics, never from the content of what centers keep in it",
            "Our legitimate interests",
          ],
          [
            "Sending you news about our services, where you have agreed to it",
            "Your consent, which you can withdraw at any time",
          ],
          [
            "Meeting legal requirements and lawful requests from authorities",
            "Our legal obligations",
          ],
        ]}
      />

      <h2>5. Artificial intelligence in the platform</h2>
      <p>
        <strong>The features.</strong> The platform has four AI features:
        drafting contract wording; reading a passport or an Emirates ID to fill
        in a form; an assistant that staff, and a center’s clients in its
        portal, can ask by typing; and, for staff only, talking to the assistant
        aloud. Each feature is off until both Marters and the business center
        switch it on. A center’s administrator can see which are on, and which
        provider answers each, in <strong>Settings › Data privacy</strong>.
      </p>
      <p>
        <strong>What is automated.</strong> Some processing in these features is
        not started or directed by a person step by step. When asked a question,
        the assistant itself chooses which of the center’s records to read,
        within what the person asking may see. It then writes an answer, and can
        propose a plan of steps. The ID reader reads the fields from the picture
        of a document. Drafting writes wording for a section of a contract. In
        each case the purposes are set by people: to help staff and clients find
        information and fill in forms, to save typing, and to draft wording a
        person then reviews.
      </p>
      <p>
        <strong>Outputs, and how they are used.</strong> Answers, filled-in
        forms, draft wording and proposed plans are shown to the person who
        asked, who checks them. AI in the platform never approves, signs or
        sends anything, never decides an amount, and never makes a decision
        about a person on its own. A person confirms every action it proposes,
        and the platform records what was confirmed and by whom.
      </p>
      <p>
        <strong>Safeguards.</strong>
      </p>
      <ul>
        <li>
          The assistant acts only as the person asking, and reads only what
          their role may see.
        </li>
        <li>
          It never sends an ID number, a bank detail or a document’s file to the
          provider.
        </li>
        <li>Drafting sends no names, amounts or dates.</li>
        <li>
          A center’s past contracts are redacted inside the platform, and
          checked by the center, before any of their wording is sent.
        </li>
        <li>An amount is used only as the person typed or said it.</li>
        <li>Providers may not use what they are sent to train their models.</li>
      </ul>
      <p>
        The design follows the OECD AI Principles: human oversight,
        transparency, robustness and accountability.
      </p>
      <p>
        <strong>Conversations with the assistant</strong> belong to the center.
        A conversation is kept for 90 days and then emptied, unless a plan ran
        in it or a form it filled was saved. That conversation is kept with the
        records it changed, so the change can be traced. If you talk to the
        assistant, we keep the words it heard as text and never the audio.
        Marters’ staff read a conversation only at the center’s request or with
        its permission, and each reading is recorded in the center’s own
        activity log, with its reason.
      </p>
      <p>
        <strong>Providers.</strong> The AI providers are listed in section 6.
        When a feature is on, the data a request needs is sent to its provider
        to produce the answer, and the provider processes it in the United
        States.
      </p>

      <h2>6. Who we share it with</h2>
      <p>
        <strong>Our service providers</strong>, under written terms that protect
        the data as the law requires:
      </p>
      <LegalTable
        head={["Provider", "What for", "Where"]}
        rows={[
          [
            "Amazon Web Services",
            "Hosting the platform: servers, database, file storage and backups",
            "UAE (AWS Middle East (UAE) Region)",
          ],
          [
            "Amazon Simple Email Service",
            "Sending the platform’s emails",
            "UAE (AWS Middle East (UAE) Region)",
          ],
          [
            "Fasthosts",
            "Our own email, including what you write to us",
            "United Kingdom",
          ],
          [
            "Vercel",
            "Hosting our website",
            "United States, and its network of servers worldwide",
          ],
          [
            "Supabase",
            "Our website’s database: your enquiries, the calls you book, and our client portal",
            "Australia (AWS Asia Pacific (Sydney) Region)",
          ],
          [
            "Resend",
            "Sending our website’s emails, such as the confirmation of a call you book",
            "United States",
          ],
          [
            "OpenAI",
            "The AI features in section 5, where a center has switched them on; talking to the assistant",
            "United States",
          ],
          [
            "Anthropic",
            "The AI features in section 5, where a center’s agreement names it",
            "United States",
          ],
        ]}
      />
      <p>
        If you message us on WhatsApp, WhatsApp carries the message under its
        own terms.
      </p>
      <p>
        <strong>Your organisation.</strong> If your account belongs to a
        business center’s workspace, that center’s administrators can see your
        account and your activity in it.
      </p>
      <p>
        <strong>Our professional advisers</strong>, such as lawyers, accountants
        and auditors, who are bound by confidentiality.{" "}
        <strong>Authorities</strong>, where the law requires it.{" "}
        <strong>A buyer or successor</strong>, if our business is sold or
        merged, who must protect your data as this policy does.
      </p>
      <p>
        We do not sell personal data, and we do not share it for advertising.
      </p>

      <h2>7. Where it is stored, and transfers abroad</h2>
      <p>
        <strong>The platform.</strong> We store the platform’s data in the
        United Arab Emirates, in the AWS Middle East (UAE) Region, backups
        included.
      </p>
      <p>
        <strong>Our website and email.</strong> Our website is hosted by Vercel
        in the United States. What you send through its forms, the calls you
        book and our client portal are kept by Supabase in Australia, and its
        emails are sent by Resend in the United States. Our own email is kept by
        Fasthosts in the United Kingdom.
      </p>
      <p>The platform’s data is processed outside the UAE only:</p>
      <ul>
        <li>
          by the AI providers in section 6, in the United States, for the AI
          features a center has switched on;
        </li>
        <li>
          when an email reaches its recipient’s own mail provider, wherever that
          is; and
        </li>
        <li>when you use the platform from abroad.</li>
      </ul>
      <p>
        When personal data leaves the DIFC, we transfer it only as DIFC law
        allows: to a country the DIFC Commissioner of Data Protection recognises
        as giving adequate protection, or with appropriate safeguards such as
        standard contractual clauses.
      </p>

      <h2>8. How long we keep it</h2>
      <LegalTable
        head={["Data", "How long"]}
        rows={[
          [
            "Platform and client portal accounts",
            "While your organisation uses the platform. When an account is closed, the person’s name stays on the records they made, as part of the organisation’s history. It is deleted with the organisation’s data when its service ends.",
          ],
          [
            "Sign-in and security records",
            "12 months, then deleted. When an organisation stops using our services, within 30 days.",
          ],
          [
            "Service statistics",
            "Kept to improve the platform. They hold no content of what is kept in it.",
          ],
          [
            "Business contacts, enquiries and correspondence",
            "While we work together, and up to two years after our last contact. This includes what you send through our website’s forms and the calls you book.",
          ],
          ["Website server logs", "Up to 90 days."],
          ["Invoices and accounting records", "As long as the law requires."],
        ]}
      />
      <p>
        When we no longer need personal data, we delete it or make it anonymous.
      </p>

      <h2>9. How we protect it</h2>
      <p>
        We encrypt personal data in transit and at rest. Each business center’s
        data is kept apart from every other center’s by the database itself.
        Only the named members of our technical team can reach the systems that
        hold it. They use two-step sign-in, and their access is recorded. No one
        else at Marters can see a center’s data, directors and co-founders
        included. Our staff are bound by confidentiality and trained in data
        protection. More on our <Link href="/trust">Trust &amp; Security</Link>{" "}
        page.
      </p>

      <h2 id="rights">10. Your rights</h2>
      <p>Under DIFC law, you have the right to:</p>
      <ul>
        <li>see the personal data we hold about you and get a copy of it;</li>
        <li>have it corrected if it is wrong, or deleted;</li>
        <li>
          restrict or object to our use of it, and object to direct marketing at
          any time;
        </li>
        <li>receive it in a format you can take elsewhere;</li>
        <li>withdraw your consent, where we rely on it; and</li>
        <li>
          not be subject to a decision based only on automated processing that
          significantly affects you.
        </li>
      </ul>
      <p>
        To use any of these rights, use{" "}
        <Link href="/data-rights">Your Data Rights</Link> or write to {mail}. We
        answer within one month, and tell you if a complex request needs longer.
        We may ask you to confirm who you are first.
      </p>
      <p>
        If your data is in a business center’s workspace (section 2), make your
        request to the center, and we will help it answer.
      </p>
      <p>
        If you are not satisfied with our answer, you may complain to the DIFC
        Commissioner of Data Protection, and you may apply to the DIFC Courts
        where the law allows.
      </p>

      <h2>11. Cookies</h2>
      <p>
        Our platform uses only the cookies it needs to sign you in, keep your
        session secure and remember your language. It keeps some display
        choices, such as a table’s columns, in your own browser. Our website
        sets one cookie to remember your cookie choice, for six months, and, if
        you sign in to our client portal, the cookies needed to keep you signed
        in; our <Link href="/cookies">Cookie Notice</Link> lists each one.
        Neither loads outside scripts, analytics, trackers or advertising
        cookies.
      </p>

      <h2>12. Children</h2>
      <p>
        Our services are for businesses and are not meant for anyone under 18.
        We do not knowingly collect personal data from children.
      </p>

      <h2>13. Changes to this policy</h2>
      <p>
        We may update this policy, and the date at the top always shows the
        latest version. If we make a significant change, we tell our customers
        before it takes effect.
      </p>
      <p>
        {site.legalName} · DIFC licence {site.difc.licenceDisplay} ·{" "}
        {site.address.registeredOffice} · {mail}
      </p>
    </LegalPage>
  );
}
