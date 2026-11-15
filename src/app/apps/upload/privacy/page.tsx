import type { Metadata } from "next";
import {
  ContactEmail,
  LegalDoc,
  List,
  Section,
} from "@/components/legal-doc";

export const metadata: Metadata = {
  title: "Privacy Policy · Secure Upload Portal",
  description:
    "How fenna.tech’s Secure Upload Portal, provided by M2 Investments Corporation (doing business as fenna.tech), handles your information.",
};

const toc = [
  { id: "scope", title: "Scope and publisher" },
  { id: "purpose", title: "What the portal is for" },
  { id: "information", title: "Information we handle" },
  { id: "storage", title: "Where files go" },
  { id: "link-lifetime", title: "How long links last" },
  { id: "access", title: "Who can see what" },
  { id: "notifications", title: "Email notifications" },
  { id: "cookies", title: "Cookies and sessions" },
  { id: "third-party", title: "Third-party services" },
  { id: "choices", title: "Your choices and requests" },
  { id: "changes", title: "Changes" },
  { id: "contact", title: "Contact" },
];

export default function UploadPortalPrivacyPage() {
  return (
    <LegalDoc
      product="upload"
      active="privacy"
      title="Privacy Policy"
      effectiveDate="November 14, 2026"
      lastUpdated="November 14, 2026"
      toc={toc}
      otherDoc={{ href: "/apps/upload/terms", title: "Terms of Service" }}
    >
      <Section id="scope" title="1. Scope and publisher">
        <p>
          This privacy statement covers fenna.tech’s{" "}
          <strong className="text-[var(--color-text-primary)]">
            secure upload portal
          </strong>
          , including live deployments such as the General Movements Assessment
          Parent Upload Portal built with the Developmental Disabilities
          Association (<strong className="text-[var(--color-text-primary)]">DDA</strong>).
        </p>
        <p>
          fenna.tech is published by Marcus Fan. For privacy questions, email{" "}
          <ContactEmail />.
        </p>
        <p>
          © 2026 fenna.tech, registered as a trade name of M2 Investments
          Corporation.
        </p>
      </Section>

      <Section id="purpose" title="2. What the portal is for">
        <p>
          The portal helps an organization collect a single file from someone
          outside the organization through a private, one-time link. Uploaded
          files are stored in cloud storage the organization owns and controls
          (for example, a clinic’s OneDrive).
        </p>
      </Section>

      <Section id="information" title="3. Information we handle">
        <p>
          Depending on how a deployment is configured, the portal may process:
        </p>
        <div className="overflow-x-auto rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/60">
                <th className="px-4 py-3 font-semibold text-[var(--color-text-primary)]">
                  Kind of information
                </th>
                <th className="px-4 py-3 font-semibold text-[var(--color-text-primary)]">
                  Examples
                </th>
                <th className="px-4 py-3 font-semibold text-[var(--color-text-primary)]">
                  Typical purpose
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              <tr>
                <td className="px-4 py-3 font-medium text-[var(--color-text-primary)]">
                  Link details
                </td>
                <td className="px-4 py-3">
                  Child or person identifier, expected date / EDC, link expiry
                </td>
                <td className="px-4 py-3">
                  Create and validate a one-time upload link
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[var(--color-text-primary)]">
                  Upload details
                </td>
                <td className="px-4 py-3">
                  Recording date, file name metadata, upload timestamps
                </td>
                <td className="px-4 py-3">
                  Accept the file and name it correctly
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[var(--color-text-primary)]">
                  Uploaded files
                </td>
                <td className="px-4 py-3">
                  Assessment videos or other documents
                </td>
                <td className="px-4 py-3">
                  Deliver the file to the organization’s storage
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[var(--color-text-primary)]">
                  Admin account details
                </td>
                <td className="px-4 py-3">
                  Microsoft account email for allowlisted staff
                </td>
                <td className="px-4 py-3">Sign in to the admin console</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[var(--color-text-primary)]">
                  Operational logs
                </td>
                <td className="px-4 py-3">
                  Errors, delivery status for notification emails
                </td>
                <td className="px-4 py-3">
                  Keep the system working and diagnose issues
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Parents and other uploaders do{" "}
          <strong className="text-[var(--color-text-primary)]">not</strong>{" "}
          create accounts. Opening a link does not require a Microsoft login.
        </p>
      </Section>

      <Section id="storage" title="4. Where files go">
        <p>
          Uploaded files are sent to the organization’s connected cloud storage
          — not to a fenna.tech “vault” that holds your content long term. The
          destination folder or account is configured by the organization in the
          admin console.
        </p>
        <p>
          fenna.tech may temporarily process upload data while moving a file to
          that destination. After a successful transfer, the durable copy lives
          with the organization.
        </p>
      </Section>

      <Section id="link-lifetime" title="5. How long links last">
        <p>
          Parent links are temporary and usually single-use. After a successful
          upload, or after the configured lifetime, the link stops working.
          Organizations choose those settings in the admin console.
        </p>
      </Section>

      <Section id="access" title="6. Who can see what">
        <List>
          <li>
            <strong className="text-[var(--color-text-primary)]">
              Uploaders
            </strong>{" "}
            only see the upload page for their own link.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">
              Allowlisted clinic or organization staff
            </strong>{" "}
            can use the admin console and access files in their own storage.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">
              fenna.tech
            </strong>{" "}
            may access operational systems as needed to host, maintain, or
            support the portal, and will not use uploaded clinical content for
            marketing.
          </li>
        </List>
      </Section>

      <Section id="notifications" title="7. Email notifications">
        <p>
          When an upload finishes, the portal may send an email to staff
          configured by the organization (for example via Azure Communication
          Services). That message typically includes identifying context and a
          link into the organization’s storage.
        </p>
      </Section>

      <Section id="cookies" title="8. Cookies and sessions">
        <p>
          The portal uses short-lived browser cookies or similar session tokens
          so a valid parent link can open the upload page, and so signed-in
          staff can use the admin console. These are functional, not advertising
          cookies.
        </p>
      </Section>

      <Section id="third-party" title="9. Third-party services">
        <p>A typical deployment may rely on:</p>
        <List>
          <li>
            Microsoft Entra ID / Microsoft Graph / OneDrive for staff sign-in
            and file storage
          </li>
          <li>Redis (for example Upstash) for link and settings data</li>
          <li>
            An email provider (for example Azure Communication Services) for
            notifications
          </li>
          <li>Hosting infrastructure (for example Vercel)</li>
        </List>
        <p>
          Each provider processes data under its own terms and the
          organization’s configuration.
        </p>
      </Section>

      <Section id="choices" title="10. Your choices and requests">
        <List>
          <li>
            <strong className="text-[var(--color-text-primary)]">
              Parents / uploaders:
            </strong>{" "}
            contact the clinic or organization that sent you the link, or email{" "}
            <ContactEmail /> if you need help reaching them.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">
              Organizations:
            </strong>{" "}
            manage links, settings, and storage access in the admin console;
            contact <ContactEmail /> for product or hosting questions.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">
              Access or deletion requests
            </strong>{" "}
            for files already in organizational storage should go to that
            organization, because those files are under their control.
          </li>
        </List>
      </Section>

      <Section id="changes" title="11. Changes">
        <p>
          We may update this statement as the product evolves. The current
          version lives at fenna.tech/apps/upload/privacy. Material changes will
          be reflected here.
        </p>
      </Section>

      <Section id="contact" title="12. Contact">
        <p>
          For privacy questions or support, email <ContactEmail />.
        </p>
      </Section>
    </LegalDoc>
  );
}
