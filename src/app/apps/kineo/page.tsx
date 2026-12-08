import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { KineoChrome } from "@/components/kineo-chrome";
import { DefinitionList } from "@/components/definition-list";
import { StatusLabel } from "@/components/status-label";
import { PLATFORMS } from "@/lib/platforms";
import { CONTACT_EMAIL } from "@/lib/site-nav";

export const metadata: Metadata = {
  title: {
    absolute: "kineō · fenna.tech",
  },
  description:
    "Simple notes and invoicing for physiotherapists. kineō keeps visit notes and invoices on your computer and phone, works offline and syncs between your devices.",
  openGraph: {
    title: "kineō · fenna.tech",
    description: "Simple notes and invoicing for physiotherapists.",
    url: "https://fenna.tech/apps/kineo",
    images: [{ url: "/kineo/og.png", width: 1200, height: 630 }],
  },
};

const features = [
  {
    term: "Visit notes",
    body: "Find your patient and write today’s note, by typing or dictating. Copy your last note to start from, or add to or replace an earlier one. Every visit keeps its own note and edit time.",
  },
  {
    term: "Invoicing",
    body: "Put one or more visits on an invoice, pick line items from your own price list and add tax if you need it. Preview it exactly as your patient will see it, send it, and record the payment when it comes in.",
  },
  {
    term: "Works offline",
    body: "kineō keeps your notes and invoices on your computer and phone, so it works without a connection and syncs between your devices when you’re back online.",
  },
];

const section = "border-t border-[var(--color-border-subtle)] py-12 md:py-16";
const h2 =
  "font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl [text-wrap:balance]";
const body = "max-w-[32.5rem] text-base leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]";
const textLink =
  "text-[var(--color-accent-text)] underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-sm";

export default function KineoPage() {
  return (
    <KineoChrome active="overview">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <section className="pt-10 pb-12 md:pt-24 md:pb-16">
          <div className="max-w-[40rem]">
            <StatusLabel>{PLATFORMS.kineo.status}</StatusLabel>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl [text-wrap:balance]">
              Less paperwork, more patients
            </h1>
            <p className="mt-6 text-lg leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
              Simple notes and invoicing for physiotherapists in private
              practice. Write the visit note, put the visit on an invoice, and
              record the payment when it comes in.
            </p>
            <Link
              href="/apps/install#kineo"
              className="mt-8 inline-flex min-h-11 items-center rounded-xl bg-[var(--color-accent-solid)] px-6 py-3 text-[15px] font-medium text-[var(--color-text-on-accent)] transition-colors duration-150 hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2"
            >
              Download kineō
            </Link>
            <p className="mt-4 text-sm text-[var(--color-text-secondary)]">{PLATFORMS.kineo.sentence}</p>
          </div>
        </section>

        {/* Live capture over made-up demo data only. */}
        <Image
          src="/kineo/invoice.png"
          width={2560}
          height={1600}
          priority
          sizes="(min-width: 1152px) 1072px, 100vw"
          alt="kineō on a desktop: an invoice for a made-up patient, waiting on payment, with a preview of how the patient will see it."
          className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-surface)]"
        />

        <section aria-labelledby="features" className={`mt-12 md:mt-16 ${section}`}>
          <h2 id="features" className={h2}>What it does</h2>
          <DefinitionList items={features} />
        </section>

        <section aria-labelledby="who" className={section}>
          <h2 id="who" className={h2}>Built for solo physios in BC</h2>
          <p className={`mt-5 md:mt-6 ${body}`}>
            kineō is made for physiotherapists in British Columbia who run their
            own practice. It does two things, notes and invoices, and keeps
            everything else out of the way.
          </p>
          <p className={`mt-4 ${body}`}>
            Home shows who you’re seeing and what needs doing: visits ready to
            invoice, invoices not sent yet and invoices waiting on payment. Your
            patients handle their own payment and insurance claims; kineō keeps a
            record of what’s been paid for your taxes.
          </p>
        </section>

        <section aria-labelledby="privacy" className={section}>
          <h2 id="privacy" className={h2}>Privacy</h2>
          <p className={`mt-5 md:mt-6 ${body}`}>
            Your notes and invoices are stored on your own devices first and sync
            over an encrypted connection. Every record is locked to your account,
            so no one else using kineō can see your patients’ information.
            Sign-in is handled by Clerk, which only holds your login details;
            patient information never goes to Clerk. kineō never submits
            insurance claims or sends patient records anywhere for you.
          </p>
          <p className={`mt-4 ${body}`}>
            <Link href="/apps/kineo/privacy" className={textLink}>Privacy policy</Link>
          </p>
        </section>

        <section aria-labelledby="questions" className={section}>
          <h2 id="questions" className={h2}>Questions</h2>
          <p className={`mt-5 md:mt-6 ${body}`}>
            kineō is in beta. Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={textLink}>{CONTACT_EMAIL}</a>{" "}
            with questions, feedback or anything that doesn’t work.
          </p>
        </section>
      </div>
    </KineoChrome>
  );
}
