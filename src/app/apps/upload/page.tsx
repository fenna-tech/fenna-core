import type { Metadata } from "next";
import { Pill, ProductHero, Prose, RuledList, Section, type ListItem } from "@/components/page-parts";
import { ProductArt } from "@/components/product-art";
import { SiteFrame } from "@/components/site-frame";
import { CONTACT_EMAIL } from "@/lib/site-nav";

/** The client's own public page for the portal (named with the client's OK, 8 Dec 2026). */
const PORTAL_PUBLIC_PAGE = "https://upload.develop.bc.ca";

export const metadata: Metadata = {
  title: "Secure Upload Portal · fenna.tech",
  description:
    "A small web portal that collects one file through a private, single-use link and saves it straight to your organization's OneDrive. In use at the Developmental Disabilities Association.",
  openGraph: {
    title: "Secure Upload Portal · fenna.tech",
    description:
      "Collect one file through a private, single-use link, saved straight to your organization's OneDrive.",
    url: "https://fenna.tech/apps/upload",
  },
};

const steps: ListItem[] = [
  {
    term: "Staff create a private link",
    body: "A staff member signs in with their Microsoft work account, enters the details for the file they need, and gets a link meant for one person. They send it however they normally would: text, email or in person.",
  },
  {
    term: "The sender opens it on their phone",
    body: "There’s no app to install and no account to create. The link opens a simple page that asks for the file and anything else you need, such as the date a video was filmed.",
  },
  {
    term: "They upload one file",
    body: "Progress shows on screen. Large videos are sent in pieces, so a dropped connection doesn’t mean starting over. Once the upload finishes, the link stops working.",
  },
  {
    term: "Your team gets an email",
    body: "The file is already in your OneDrive folder, renamed from the details staff entered. The email links straight to it.",
  },
];

const needs: ListItem[] = [
  {
    term: "Microsoft 365",
    body: "Your organization signs in staff with Microsoft work accounts and stores files in OneDrive. Files go to a folder you choose, in an account you own.",
  },
  {
    term: "Setup",
    body: "We register the portal with your Microsoft 365 tenant, connect the folder, add the staff who can create links, and set how files are named. You approve the access it asks for.",
  },
  {
    term: "Time",
    body: "We agree a timeline with you before we start. Most of it depends on your IT team’s approval of the Microsoft 365 connection.",
  },
];

const caseStudy: ListItem[] = [
  {
    term: "What they needed",
    body: "The association’s infant development clinic runs General Movements Assessments, which rely on short videos that parents film of their baby at home. Getting those videos in by email was slow and unreliable, the files were often too large to send, and they ended up scattered across inboxes instead of in the clinic’s records.",
  },
  {
    term: "What we built",
    body: "A version of the portal for the clinic. Staff sign in with their existing Microsoft 365 accounts and create a link for each family. Parents upload the video from their phone, and it lands in the clinic’s OneDrive folder, named the way the clinic files its records. Staff get an email when it arrives.",
  },
  {
    term: "How it’s going",
    body: "The clinic has used it with families since summer 2026.",
  },
];

export default function UploadPage() {
  return (
    <SiteFrame active="upload">
      <ProductHero
        art={<ProductArt product="upload" priority />}
        eyebrow="Upload Portal · In use since summer 2026"
        lines={["Collect sensitive files", "without the hassle"]}
        action={<Pill href={`mailto:${CONTACT_EMAIL}`}>Email us</Pill>}
        note="Each portal is set up for one organization, so there’s no public sign-up."
      >
        A small web portal that collects one file through a private, single-use link and saves it
        straight to your organization’s OneDrive. The person sending the file doesn’t need an
        account, and nobody has to email a huge attachment.
      </ProductHero>

      <Section id="how" lines={["How it works"]}>
        <RuledList items={steps} numbered />
      </Section>

      <Section id="needs" lines={["What you need"]}>
        <RuledList items={needs} />
      </Section>

      <Section
        id="case-study"
        lines={["In use at the Developmental", "Disabilities Association"]}
        action={
          <div className="space-y-4 text-ink-soft lg:pr-8">
            <p>GMA Parent Upload Portal, in use since summer 2026. References on request.</p>
            <Pill href={PORTAL_PUBLIC_PAGE}>See the public page</Pill>
          </div>
        }
      >
        <RuledList items={caseStudy} />
      </Section>

      <Section
        id="privacy"
        lines={["Privacy"]}
        action={<Pill href="/apps/upload/privacy">Privacy policy</Pill>}
      >
        <Prose>
          <p>
            Files go to your storage, not ours. The portal may hold a file briefly while it moves it
            to your OneDrive, and keeps only what it needs to run links: the details staff entered,
            when the link expires and when the upload happened. Senders never create an account. We
            don’t use uploaded content for anything except delivering it to you.
          </p>
        </Prose>
      </Section>

      <Section
        id="contact"
        lines={["Want a portal like this?"]}
        action={<Pill href={`mailto:${CONTACT_EMAIL}`}>Email us</Pill>}
      >
        <Prose>
          <p>
            If your team collects forms, documents, photos or recordings from people outside your
            organization, we can build a version for your workflow and your Microsoft 365 setup.
          </p>
        </Prose>
      </Section>
    </SiteFrame>
  );
}
