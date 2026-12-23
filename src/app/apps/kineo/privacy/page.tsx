import type { Metadata } from "next";
import {
  ContactEmail,
  ExtLink,
  IntLink,
  LegalDoc,
  List,
  Section,
} from "@/components/legal-doc";

export const metadata: Metadata = {
  title: "Privacy policy · kineō",
  description:
    "What information kineō handles, where it goes and what you can do about it. kineō is made by fenna.tech, a business name of M2 Investments Corporation, in British Columbia, Canada.",
};

const toc = [
  { id: "who-we-are", title: "Who we are" },
  { id: "what-we-collect", title: "What we collect" },
  { id: "patient-information", title: "Patient information" },
  { id: "where-your-data-is-stored", title: "Where your data is stored" },
  { id: "who-we-share-it-with", title: "Who we share it with" },
  { id: "how-long-we-keep-it", title: "How long we keep it" },
  { id: "your-rights", title: "Your rights" },
  { id: "security", title: "Security" },
  { id: "children", title: "Children" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "Contact" },
];

export default function KineoPrivacyPage() {
  return (
    <LegalDoc
      product="kineo"
      active="privacy"
      title="Privacy policy"
      lastUpdated="December 23, 2026"
      toc={toc}
      otherDoc={{ href: "/apps/kineo/terms", title: "Terms of use" }}
    >
      <Section id="who-we-are" title="Who we are">
        <p>
          kineō is an app for health professionals in British Columbia, such as
          physiotherapists, to write visit notes and send invoices. It is made by
          fenna.tech, a business name of M2 Investments Corporation, in British
          Columbia, Canada (“we”, “us”).
        </p>
        <p>
          This policy explains what information kineō handles, where it goes and
          what you can do about it. “You” means the clinician who uses
          kineō. We handle personal information in line with British
          Columbia’s Personal Information Protection Act (PIPA).
        </p>
      </Section>

      <Section id="what-we-collect" title="What we collect">
        <p>About you, the practitioner:</p>
        <List>
          <li>
            Your account: your email address, and your name and picture if you
            choose “Continue with Google”. This is held by Clerk, our sign-in
            provider (see “
            <IntLink href="#who-we-share-it-with">Who we share it with</IntLink>
            ”).
          </li>
          <li>
            Your profile and settings: the name, title, clinic, address and
            phone number you enter in Your profile, your price list, tax rate,
            invoice number settings and invoice style, including any logo you
            upload.
          </li>
          <li>
            That you agreed to these documents: when you create an account, the
            date you agreed to the <IntLink href="/apps/kineo/terms">Terms of use</IntLink>{" "}
            and this policy.
          </li>
          <li>
            Technical information: when the apps connect to our server, it sees
            your device’s IP address and the time of each request. Our
            server’s logs never record your sign-in tokens or the content of
            your notes.
          </li>
        </List>
        <p>
          About your patients, which you enter: see “
          <IntLink href="#patient-information">Patient information</IntLink>”.
        </p>
        <p>
          What we don’t collect: the apps have no advertising, no analytics and
          no tracking. Our website sets no cookies and loads nothing from other
          companies. We don’t sell or rent anyone’s information.
        </p>
      </Section>

      <Section id="patient-information" title="Patient information">
        <p>
          kineō stores the patient information you enter: names, reasons for
          visit, visit dates and notes, billing addresses, funding details such
          as a funder’s claim or billing number, and invoices.
        </p>
        <p>
          You are responsible for your patients’ information. As the
          clinician, you collect it, decide what to record and decide who
          receives it. We act as your service provider: we store and sync it so
          you can use kineō, and we don’t use it for anything else.
        </p>
        <List>
          <li>
            We never contact your patients, and we never send them invoices. You
            send invoices yourself, as PDFs.
          </li>
          <li>Invoices never include note text.</li>
          <li>
            We don’t look at patient information, except to fix a problem you
            ask us to fix, to keep the service running and secure, or when the
            law requires it. If the law requires us to disclose it, we’ll tell
            you first unless the law forbids that.
          </li>
          <li>
            We never use patient information to train software, for marketing,
            or to build profiles.
          </li>
        </List>
      </Section>

      <Section id="where-your-data-is-stored" title="Where your data is stored">
        <List>
          <li>
            On your devices. Each device you sign in on keeps a copy of your
            practice, so kineō works without an internet connection. Signing out
            removes it from that device. On a phone, it’s protected by the
            phone’s own encryption, which is on whenever the phone has a
            passcode. On a computer, it’s protected by your computer’s disk
            encryption (FileVault on a Mac, BitLocker on Windows); turn that
            on.
          </li>
          <li>
            On our server, in Toronto, Ontario, Canada. Changes you make are
            sent over an encrypted connection to a server we operate in Toronto,
            Ontario, in Oracle Cloud’s Canada Southeast region. If we move to
            another host, your data will stay in Canada, and we’ll update this
            policy first.
          </li>
          <li>
            Backups. We back up the server’s data every night. Backups are
            encrypted, and only we hold the key that can read them. They’re kept
            in Canada.
          </li>
          <li>
            Your sign-in details are held by Clerk, in the United States (see
            below). Patient information never goes to Clerk.
          </li>
        </List>
      </Section>

      <Section id="who-we-share-it-with" title="Who we share it with">
        <p>
          We share information only with these companies, only for what’s
          listed, and never patient information:
        </p>
        <List>
          <li>
            Clerk (<ExtLink href="https://clerk.com">clerk.com</ExtLink>), our
            sign-in provider, in the United States. It holds your email address,
            sign-in history and, if you use Google, your name and picture from
            Google. It also runs checks to block automated sign-up abuse.
            Because Clerk is in the United States, US law applies to the
            information it holds.
          </li>
          <li>
            Google, only if you choose “Continue with Google”. Google tells
            Clerk your name, email address and picture, and learns that you
            signed in to kineō.
          </li>
          <li>
            Apple and Google’s app stores, which deliver the phone app under
            their own privacy policies.
          </li>
        </List>
        <p>
          Apart from these, we disclose information only if the law requires it,
          as described in “
          <IntLink href="#patient-information">Patient information</IntLink>”.
        </p>
      </Section>

      <Section id="how-long-we-keep-it" title="How long we keep it">
        <List>
          <li>
            While your account is open, we keep your practice so you can use it
            on any of your devices.
          </li>
          <li>
            When you close your account, we delete your practice from our server
            90 days later. The 90 days let you change your mind or ask us for a
            copy. Our encrypted backups are replaced within 14 days after that,
            so nothing remains.
          </li>
          <li>
            Your sign-in details at Clerk are deleted when we delete your
            practice.
          </li>
          <li>
            Your own records: your College requires you to keep clinical and
            billing records for a set time. kineō isn’t a records archive.
            Before you close your account, ask us for a copy of your practice,
            or keep your invoices as PDFs.
          </li>
        </List>
      </Section>

      <Section id="your-rights" title="Your rights">
        <p>You can:</p>
        <List>
          <li>
            See and correct your information at any time in the apps: your
            patients, notes, invoices and profile.
          </li>
          <li>
            Get a copy of your practice. Email us and we’ll send it to you
            within 30 days.
          </li>
          <li>
            Delete your account in the app: Settings › Delete account. Or email
            us and we’ll do it for you. Either way, we delete your practice as
            described in “
            <IntLink href="#how-long-we-keep-it">How long we keep it</IntLink>”.
          </li>
          <li>
            Ask what information we hold about you, and how we’ve used it.
            We’ll answer within 30 days.
          </li>
          <li>
            Complain. Contact us first. If you’re not satisfied, you can contact
            the Office of the Information and Privacy Commissioner for British
            Columbia (<ExtLink href="https://www.oipc.bc.ca">oipc.bc.ca</ExtLink>).
          </li>
        </List>
        <p>
          Patients who ask about their information should contact their
          clinician. If a patient contacts us, we’ll refer them to you,
          and help you answer.
        </p>
      </Section>

      <Section id="security" title="Security">
        <List>
          <li>
            Every connection between the apps and our server is encrypted
            (HTTPS).
          </li>
          <li>
            Our server lets each practitioner reach only their own practice.
            This is enforced by the database itself, not just the apps.
          </li>
          <li>
            Your sign-in session is kept in your device’s secure storage (the
            macOS Keychain or Windows Credential Manager on a computer, the
            Keychain or Keystore on a phone).
          </li>
          <li>Backups are encrypted, and only we can read them.</li>
          <li>
            The server sits behind a firewall, is kept up to date, and is
            reached for administration only from our own devices.
          </li>
        </List>
        <p>
          No system is perfectly secure. If we learn of a breach that affects
          your information or your patients’, we’ll tell you promptly. We’ll
          give you what you need to meet your own obligations, including
          notifying patients if that’s required.
        </p>
        <p>
          Please help: use a passcode on your phone, turn on your computer’s
          disk encryption, and sign out of kineō on any device you stop using.
        </p>
      </Section>

      <Section id="children" title="Children">
        <p>
          kineō is for health professionals, not for children, and we don’t
          knowingly collect information from anyone under 19 as a user. Your
          patients may include children. Their information is yours to handle,
          including consent from a parent or guardian where your College’s
          standards require it.
        </p>
      </Section>

      <Section id="changes" title="Changes to this policy">
        <p>
          If we change this policy, we’ll update the date at the top. If the
          change matters, such as a new company handling your information or a
          change in where it’s stored, we’ll tell you in the app or by email at
          least 30 days before it takes effect.
        </p>
      </Section>

      <Section id="contact" title="Contact">
        <p>
          Questions, requests or complaints about privacy: <ContactEmail />.
        </p>
        <p>fenna.tech (M2 Investments Corporation), British Columbia, Canada.</p>
      </Section>
    </LegalDoc>
  );
}
