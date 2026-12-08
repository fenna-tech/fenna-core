import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CONTACT_EMAIL } from "@/lib/site-nav";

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

const steps = [
  {
    title: "Staff create a private link.",
    body: "A staff member signs in with their Microsoft work account, enters the details for the file they need, and gets a link meant for one person. They send it however they normally would: text, email or in person.",
  },
  {
    title: "The sender opens it on their phone.",
    body: "There’s no app to install and no account to create. The link opens a simple page that asks for the file and anything else you need, such as the date a video was filmed.",
  },
  {
    title: "They upload one file.",
    body: "Progress shows on screen. Large videos are sent in pieces, so a dropped connection doesn’t mean starting over. Once the upload finishes, the link stops working.",
  },
  {
    title: "Your team gets an email.",
    body: "The file is already in your OneDrive folder, renamed from the details staff entered. The email links straight to it.",
  },
];

const needs = [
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

const caseStudy = [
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

const section = "border-t border-[var(--color-border-subtle)] py-12 md:py-16";
const h2 =
  "font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl [text-wrap:balance]";
const body = "max-w-[32.5rem] text-base leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]";
const textLink =
  "text-[var(--color-accent-text)] underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-sm";

function DefinitionList({ items }: { items: { term: string; body: string }[] }) {
  return (
    <dl className="mt-5 md:mt-6">
      {items.map((item) => (
        <div
          key={item.term}
          className="grid gap-2 border-t border-[var(--color-border-subtle)] py-5 md:grid-cols-[160px_1fr] md:gap-8"
        >
          <dt className="text-lg font-medium text-[var(--color-text-primary)]">{item.term}</dt>
          <dd className={body}>{item.body}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function UploadPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-page)] text-[var(--color-text-primary)]">
      <SiteHeader active="upload" />

      <main id="main-content" className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
          <div className="mx-auto max-w-[65ch]">
            <section className="pt-10 pb-12 md:pt-24 md:pb-20">
              <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl [text-wrap:balance]">
                Collect sensitive files without the hassle
              </h1>
              <p className="mt-6 max-w-[32.5rem] text-lg leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
                A small web portal that collects one file through a private,
                single-use link and saves it straight to your organization’s
                OneDrive. The person sending the file doesn’t need an account,
                and nobody has to email a huge attachment.
              </p>
            </section>

            <section aria-labelledby="how" className={section}>
              <h2 id="how" className={h2}>How it works</h2>
              <ol className="mt-5 space-y-7 md:mt-6 md:space-y-8">
                {steps.map((step, i) => (
                  <li key={step.title} className="grid grid-cols-[32px_1fr] gap-4 md:grid-cols-[48px_1fr] md:gap-6">
                    <span
                      aria-hidden="true"
                      className="font-[family-name:var(--font-display)] text-4xl leading-none tabular-nums text-[var(--color-accent-text)]"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-medium text-[var(--color-text-primary)]">{step.title}</h3>
                      <p className={`mt-1 ${body}`}>{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="needs" className={section}>
              <h2 id="needs" className={h2}>What you need</h2>
              <DefinitionList items={needs} />
            </section>

            <section aria-labelledby="privacy" className={section}>
              <h2 id="privacy" className={h2}>Privacy</h2>
              <p className={`mt-5 md:mt-6 ${body}`}>
                Files go to your storage, not ours. The portal may hold a file
                briefly while it moves it to your OneDrive, and keeps only what
                it needs to run links: the details staff entered, when the link
                expires and when the upload happened. Senders never create an
                account. We don’t use uploaded content for anything except
                delivering it to you.
              </p>
              <p className={`mt-4 ${body}`}>
                <Link href="/apps/upload/privacy" className={textLink}>Privacy policy</Link>
                <span aria-hidden="true"> · </span>
                <Link href="/apps/upload/terms" className={textLink}>Terms of service</Link>
              </p>
            </section>

            <section aria-labelledby="case-study" className={section}>
              <h2 id="case-study" className={h2}>
                In use at the Developmental Disabilities Association
              </h2>
              <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                GMA Parent Upload Portal · in use since summer 2026
              </p>
              <DefinitionList items={caseStudy} />
              <p className="border-t border-[var(--color-border-subtle)] pt-5 text-base font-medium text-[var(--color-text-primary)]">
                References on request.
              </p>
            </section>

            <section aria-labelledby="contact" className={section}>
              <h2 id="contact" className={h2}>Want a portal like this?</h2>
              <p className={`mt-5 md:mt-6 ${body}`}>
                If your team collects forms, documents, photos or recordings
                from people outside your organization, we can build a version
                for your workflow and your Microsoft 365 setup.
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-[var(--color-accent-solid)] px-6 py-3 text-[15px] font-medium text-[var(--color-text-on-accent)] transition-colors duration-150 hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
              >
                Email {CONTACT_EMAIL}
              </a>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
