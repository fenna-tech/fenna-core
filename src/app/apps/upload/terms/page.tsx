import type { Metadata } from "next";
import {
  ContactEmail,
  IntLink,
  LegalDoc,
  List,
  Section,
} from "@/components/legal-doc";

export const metadata: Metadata = {
  title: "Terms of Service · Secure Upload Portal",
  description:
    "The terms for using fenna.tech’s Secure Upload Portal, provided by M2 Investments Corporation (doing business as fenna.tech).",
};

const toc = [
  { id: "scope", title: "Scope and acceptance" },
  { id: "service", title: "The service" },
  { id: "eligibility", title: "Who may use it" },
  { id: "acceptable-use", title: "Acceptable use" },
  { id: "files-ownership", title: "Files and ownership" },
  { id: "privacy", title: "Privacy" },
  { id: "availability", title: "Availability and changes" },
  { id: "no-medical-advice", title: "No medical advice" },
  { id: "disclaimers", title: "Disclaimers" },
  { id: "liability", title: "Limitation of liability" },
  { id: "organizations", title: "Organizations engaging fenna.tech" },
  { id: "contact", title: "Contact" },
  { id: "changes", title: "Changes" },
];

export default function UploadPortalTermsPage() {
  return (
    <LegalDoc
      product="upload"
      active="tos"
      title="Terms of Service"
      effectiveDate="November 14, 2026"
      lastUpdated="November 14, 2026"
      toc={toc}
      otherDoc={{ href: "/apps/upload/privacy", title: "Privacy Policy" }}
    >
      <Section id="scope" title="1. Scope and acceptance">
        <p>
          These terms cover use of fenna.tech’s{" "}
          <strong className="text-[var(--color-text-primary)]">
            secure upload portal
          </strong>
          , including the live General Movements Assessment Parent Upload Portal
          built with the Developmental Disabilities Association (
          <strong className="text-[var(--color-text-primary)]">DDA</strong>).
        </p>
        <p>
          fenna.tech is published by Marcus Fan. Questions:{" "}
          <ContactEmail />.
        </p>
        <p>
          © 2026 fenna.tech, registered as a trade name of M2 Investments
          Corporation.
        </p>
        <p>
          By using the portal — as staff, as someone uploading a file through a
          link, or as an organization evaluating a tailored deployment — you
          agree to these terms.
        </p>
      </Section>

      <Section id="service" title="2. The service">
        <p>The portal provides:</p>
        <List>
          <li>temporary, typically single-use upload links</li>
          <li>an admin console for allowlisted staff</li>
          <li>
            delivery of uploaded files into cloud storage the organization
            connects
          </li>
          <li>optional email notifications when uploads complete</li>
        </List>
        <p>
          It is{" "}
          <strong className="text-[var(--color-text-primary)]">not</strong> a
          full electronic medical record, video editing tool, or general
          file-sharing platform.
        </p>
      </Section>

      <Section id="eligibility" title="3. Who may use it">
        <List>
          <li>
            <strong className="text-[var(--color-text-primary)]">
              Organizations
            </strong>{" "}
            may use a deployment they have arranged with fenna.tech, subject to
            any separate agreement.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">Staff</strong>{" "}
            may use the admin console only with an allowlisted account and only
            for legitimate organizational purposes.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">
              Parents and other uploaders
            </strong>{" "}
            may use a link solely to submit the requested file for the person and
            purpose the link was created for.
          </li>
        </List>
        <p>
          Do not share a parent link publicly or with people who should not
          receive it.
        </p>
      </Section>

      <Section id="acceptable-use" title="4. Acceptable use">
        <p>You agree not to:</p>
        <List>
          <li>upload unlawful, harmful, or unrelated content</li>
          <li>
            attempt to access another person’s link, data, or admin areas
            without authorization
          </li>
          <li>probe, overload, or disrupt the service</li>
          <li>reverse engineer the service except where applicable law allows</li>
          <li>
            use the portal to spam or send unsolicited bulk communications
          </li>
        </List>
        <p>
          Organizations are responsible for how they configure the portal, who
          they allowlist, which storage they connect, and how they handle files
          after upload.
        </p>
      </Section>

      <Section id="files-ownership" title="5. Files and ownership">
        <List>
          <li>Uploaded files are intended for the receiving organization.</li>
          <li>
            Organizations are responsible for their own retention, access
            control, and clinical or business use of those files.
          </li>
          <li>
            fenna.tech does not claim ownership of clinical content you upload
            or store through the portal.
          </li>
        </List>
      </Section>

      <Section id="privacy" title="6. Privacy">
        <p>
          How information is handled is described in the{" "}
          <IntLink href="/apps/upload/privacy">Privacy Policy</IntLink>. That
          statement is part of how we operate the service.
        </p>
      </Section>

      <Section id="availability" title="7. Availability and changes">
        <p>
          We aim to keep the portal reliable, but we do not guarantee
          uninterrupted availability. Features, wording, and hosting details may
          change as we improve the product. We may suspend access that appears
          abusive or insecure.
        </p>
      </Section>

      <Section id="no-medical-advice" title="8. No medical advice">
        <p>
          Nothing in the portal is medical advice. Clinical decisions remain
          with qualified professionals and the organizations that use the
          system.
        </p>
      </Section>

      <Section id="disclaimers" title="9. Disclaimers">
        <p>
          The portal is provided{" "}
          <strong className="text-[var(--color-text-primary)]">as is</strong>{" "}
          and{" "}
          <strong className="text-[var(--color-text-primary)]">
            as available
          </strong>
          , to the fullest extent permitted by law. fenna.tech disclaims
          warranties of merchantability, fitness for a particular purpose, and
          non-infringement, except where such disclaimers are not allowed.
        </p>
      </Section>

      <Section id="liability" title="10. Limitation of liability">
        <p>
          To the fullest extent permitted by law, fenna.tech and Marcus Fan are
          not liable for indirect, incidental, special, consequential, or
          punitive damages, or for lost data, lost profits, or business
          interruption arising from use of the portal. Where liability cannot be
          excluded, it is limited to the greater of (a) fees paid to fenna.tech
          for the service in the three months before the claim, or (b) CAD $100.
        </p>
      </Section>

      <Section id="organizations" title="11. Organizations engaging fenna.tech">
        <p>
          If you want a tailored portal for your team, reach out at{" "}
          <ContactEmail />. A separate statement of work or agreement may apply
          to that engagement; these terms still cover use of the hosted product
          unless that agreement says otherwise.
        </p>
      </Section>

      <Section id="contact" title="12. Contact">
        <p>
          For questions or support, email <ContactEmail />.
        </p>
      </Section>

      <Section id="changes" title="13. Changes">
        <p>
          We may update these terms. The current version is published at
          fenna.tech/apps/upload/terms. Continued use after updates means you
          accept the revised terms.
        </p>
      </Section>
    </LegalDoc>
  );
}
