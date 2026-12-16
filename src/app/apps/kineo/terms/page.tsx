import type { Metadata } from "next";
import {
  ContactEmail,
  IntLink,
  LegalDoc,
  List,
  Section,
} from "@/components/legal-doc";

export const metadata: Metadata = {
  title: "Terms of use · kineō",
  description:
    "The terms of use for kineō, the notes and invoicing app for physiotherapists in British Columbia, made by fenna.tech (M2 Investments Corporation).",
};

const toc = [
  { id: "agreement", title: "Agreement" },
  { id: "the-service", title: "The service" },
  { id: "your-account", title: "Your account" },
  { id: "your-responsibilities", title: "Your responsibilities" },
  {
    id: "patient-data-and-professional-obligations",
    title: "Patient data and professional obligations",
  },
  { id: "fees", title: "Fees" },
  { id: "beta-software", title: "Beta software" },
  { id: "intellectual-property", title: "Intellectual property" },
  { id: "disclaimers", title: "Disclaimers" },
  { id: "limitation-of-liability", title: "Limitation of liability" },
  { id: "ending-your-account", title: "Ending your account" },
  { id: "changes", title: "Changes" },
  { id: "governing-law", title: "Governing law" },
  { id: "contact", title: "Contact" },
];

function PrivacyLink() {
  return <IntLink href="/apps/kineo/privacy">Privacy policy</IntLink>;
}

export default function KineoTermsPage() {
  return (
    <LegalDoc
      product="kineo"
      active="tos"
      title="Terms of use"
      lastUpdated="December 16, 2026"
      toc={toc}
      otherDoc={{ href: "/apps/kineo/privacy", title: "Privacy policy" }}
    >
      <Section id="agreement" title="Agreement">
        <p>
          These terms are an agreement between you and M2 Investments
          Corporation, doing business as fenna.tech, in British Columbia, Canada
          (“we”, “us”), the maker of kineō. By creating an account or using
          kineō, you agree to these terms and to our <PrivacyLink />.
        </p>
        <p>
          kineō is for regulated health professionals, starting with
          physiotherapists in British Columbia. To use it, you must be at least
          19 and able to agree to these terms. If you use kineō for a clinic or
          company, you agree for it too.
        </p>
      </Section>

      <Section id="the-service" title="The service">
        <p>
          kineō is an app for your computer and phone. With it you write visit
          notes, keep a list of your patients and send invoices. It works
          without an internet connection and syncs your practice between your
          devices through our server.
        </p>
        <p>
          kineō is a tool for your records. It isn’t medical, legal, tax or
          billing advice. It doesn’t submit insurance claims or contact your
          patients or funders; you send invoices yourself.
        </p>
        <p>
          We may change, add or remove features. We’ll tell you before we remove
          anything you rely on.
        </p>
      </Section>

      <Section id="your-account" title="Your account">
        <List>
          <li>
            Each account is for one practitioner. Don’t share it, and don’t let
            anyone else sign in as you.
          </li>
          <li>
            Keep your email account and your devices secure. Anyone who can read
            your email can sign in to kineō with an emailed code.
          </li>
          <li>
            Tell us right away at <ContactEmail /> if you think someone else has
            used your account.
          </li>
          <li>You’re responsible for what happens in your account.</li>
        </List>
      </Section>

      <Section id="your-responsibilities" title="Your responsibilities">
        <p>You agree to:</p>
        <List>
          <li>use kineō lawfully, and only for your own practice;</li>
          <li>
            enter information that’s accurate, and check invoices (amounts, tax,
            dates and who they’re billed to) before you send them;
          </li>
          <li>
            keep your own copy of the records your College and the law require
            you to keep (your invoice PDFs, or a copy of your practice that we
            send on request), since kineō isn’t a records archive;
          </li>
          <li>
            not try to reach anyone else’s information, test or break our
            security, overload the service, or copy or resell it.
          </li>
        </List>
      </Section>

      <Section
        id="patient-data-and-professional-obligations"
        title="Patient data and professional obligations"
      >
        <p>
          The patient information you put in kineō is yours, and so are the
          duties that come with it.
        </p>
        <List>
          <li>
            You’re responsible for having your patients’ consent, for telling
            them how their information is handled, and for meeting your
            College’s standards and the law, including British Columbia’s
            Personal Information Protection Act.
          </li>
          <li>
            We act as your service provider: we store and sync patient
            information so you can use kineō, protect it as described in our{" "}
            <PrivacyLink />, and don’t use it for anything else.
          </li>
          <li>
            If a patient asks to see or correct their information, that request
            is yours to answer; we’ll help if you ask.
          </li>
          <li>
            If we learn of a security breach affecting your patients’
            information, we’ll tell you promptly. We’ll give you what you need
            to meet your obligations.
          </li>
        </List>
      </Section>

      <Section id="fees" title="Fees">
        <p>kineō is free during the beta.</p>
        <p>
          Before we start charging, we’ll email you the price at least 30 days
          ahead. You can then choose to pay, or to close your account and take a
          copy of your practice first. We’ll never charge you without your
          agreement.
        </p>
      </Section>

      <Section id="beta-software" title="Beta software">
        <p>
          kineō is in beta. It works, but it’s still being built: features may
          change, and there may be bugs. Keep your own copies of anything
          important, such as your invoices as PDFs. Please tell us about
          problems at <ContactEmail />.
        </p>
      </Section>

      <Section id="intellectual-property" title="Intellectual property">
        <p>
          We own kineō: its software, design, name and logo. We give you a
          personal, non-transferable right to use it for your practice while
          your account is open.
        </p>
        <p>
          You own what you put in kineō: your notes, patients, invoices, profile
          and logo. You give us only the permission we need to store, sync and
          display it for you, and to back it up.
        </p>
        <p>
          If you send us suggestions, we may use them without owing you
          anything.
        </p>
      </Section>

      <Section id="disclaimers" title="Disclaimers">
        <p>
          We work to keep kineō reliable and your information safe, but we
          provide it “as is” and “as available”. As far as the law allows, we
          don’t promise that it will always be available, error-free or suited
          to a particular purpose. Check calculations, dates and anything you
          send before relying on it.
        </p>
      </Section>

      <Section id="limitation-of-liability" title="Limitation of liability">
        <p>As far as the law allows:</p>
        <List>
          <li>
            we aren’t liable for indirect or consequential losses, such as lost
            profits, lost revenue or lost time;
          </li>
          <li>
            our total liability for anything to do with kineō is limited to what
            you paid us in the 12 months before the claim, or CAD $100 if you
            paid nothing (as during the beta).
          </li>
        </List>
        <p>
          Nothing in these terms limits liability that the law doesn’t allow us
          to limit.
        </p>
      </Section>

      <Section id="ending-your-account" title="Ending your account">
        <List>
          <li>
            You can close your account at any time, in the app (Settings ›
            Delete account) or by emailing <ContactEmail />.
            We’ll delete your practice 90 days later, as our <PrivacyLink />{" "}
            describes. Ask for a copy before then if you need one.
          </li>
          <li>
            We may suspend or close your account if you seriously or repeatedly
            break these terms, or to protect other people or the service. Unless
            the law or safety prevents it, we’ll tell you first and give you a
            chance to take a copy of your practice.
          </li>
          <li>
            If we ever stop offering kineō, we’ll give you at least 60 days’
            notice and a way to take a copy of your practice.
          </li>
        </List>
      </Section>

      <Section id="changes" title="Changes">
        <p>
          We may update these terms. We’ll change the date at the top. If a
          change matters, we’ll tell you in the app or by email at least 30 days
          before it takes effect. If you keep using kineō after that, the new
          terms apply; if you don’t agree, you can close your account.
        </p>
      </Section>

      <Section id="governing-law" title="Governing law">
        <p>
          These terms are governed by the laws of British Columbia and the
          federal laws of Canada that apply there. Any dispute will be heard by
          the courts of British Columbia.
        </p>
      </Section>

      <Section id="contact" title="Contact">
        <p>
          Questions about these terms: <ContactEmail />.
        </p>
        <p>fenna.tech (M2 Investments Corporation), British Columbia, Canada.</p>
      </Section>
    </LegalDoc>
  );
}
