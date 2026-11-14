import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Building2,
  Cloud,
  FileCheck,
  Link2,
  ShieldCheck,
  Smartphone,
  Tags,
  Upload,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { GmaWorkflowStepper } from "@/components/dda-docs-chrome";

export const metadata: Metadata = {
  title: "Secure Upload Portal · fenna.tech",
  description:
    "A secure upload portal that collects sensitive recordings through single-use private links and drops them directly into your organization's cloud storage. Currently live as the GMA Parent Upload Portal for the Developmental Disabilities Association.",
  openGraph: {
    title: "Secure Upload Portal · fenna.tech",
    description:
      "Single-use private links for sensitive clinical intake files, direct to your own cloud storage.",
    url: "https://fenna.tech/apps/upload",
  },
};

const capabilities = [
  {
    icon: ShieldCheck,
    title: "One-time private links",
    body: "Each link is tied to a single person and stops working after a successful upload. No accounts, logins, or passwords for the family sending the file.",
  },
  {
    icon: Cloud,
    title: "Files land in your storage",
    body: "Uploads stream directly into cloud storage your organization owns and controls—OneDrive today, with other enterprise providers on request.",
  },
  {
    icon: Tags,
    title: "Named automatically",
    body: "Files are renamed using the clinical details you collect, so recordings arrive organized, searchable, and consistent with clinical records.",
  },
  {
    icon: Bell,
    title: "Built-in notifications",
    body: "Your clinical team receives an email notification with a direct link to the file in OneDrive the moment an upload completes.",
  },
];

const steps = [
  {
    number: "01",
    icon: Link2,
    title: "The clinic sends a private link",
    body: "Staff select the infant or client record and generate a single-use link. They send it to the parent the same way they already communicate—SMS, email, or in person.",
  },
  {
    number: "02",
    icon: Smartphone,
    title: "The parent opens it on their phone",
    body: "No app to install. No account to create. The link opens a clean, mobile-first web page asking for the video recording and the date it was filmed.",
  },
  {
    number: "03",
    icon: Upload,
    title: "They upload one video",
    body: "The parent selects the recording, starts the upload, and sees live progress on screen. Chunked streaming handles large high-definition video files smoothly.",
  },
  {
    number: "04",
    icon: Bell,
    title: "The clinic gets notified",
    body: "Staff receive an email with the child's identifier and a direct deep link to the file in the clinic's OneDrive folder, renamed to clinical convention.",
  },
];

export default function DdaLandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-page)] text-[var(--color-text-primary)]">
      <SiteHeader active="upload" />

      <main id="main-content" className="flex-1">
        {/* ==================================================================
            1. HERO SECTION WITH CONCENTRIC SUMMARY CARD
            ================================================================== */}
        <section className="relative overflow-hidden border-b border-[var(--color-border-subtle)]">
          <div
            aria-hidden="true"
            className="hero-glow pointer-events-none absolute inset-0 opacity-80"
          />
          <div className="relative mx-auto grid w-full max-w-5xl gap-10 px-6 py-16 md:grid-cols-[1.2fr_0.8fr] md:px-10 md:py-20 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] px-3 py-1 text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-accent-text)]">
                Secure Upload Portal · Live Deployment
              </div>

              <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl [text-wrap:balance]">
                Collect sensitive files{" "}
                <span className="text-[var(--color-accent-text)]">
                  without the hassle.
                </span>
              </h1>

              <p className="max-w-xl text-base leading-[1.6] text-[var(--color-text-secondary)] sm:text-lg [text-wrap:pretty]">
                A focused web portal that collects a single file through a
                private, one-time link—no accounts, no huge email
                attachments—and drops it straight into cloud storage you own.
                It’s currently live as a{" "}
                <strong className="font-semibold text-[var(--color-text-primary)]">
                  General Movements Assessment Parent Upload Portal
                </strong>{" "}
                for the Developmental Disabilities Association.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/apps/upload/docs"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-accent-solid)] px-5 py-3 text-sm font-semibold text-[var(--color-text-on-accent)] shadow-xs transition-[background-color,transform] duration-150 hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
                >
                  Read the guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/apps/upload/docs/for-organizations"
                  className="inline-flex min-h-11 items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-[background-color,border-color,transform] duration-150 hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
                >
                  Build one for your team
                </Link>
              </div>
            </div>

            {/* Concentric Radii Summary Card (Fixes v1 concentric radius mismatch!) */}
            {/* Outer radius 28px, padding 24px (p-6), inner sunken container 16px, items 8px + 8px = 16px */}
            <aside className="surface-card rounded-[28px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-sm">
              <h2 className="text-sm font-semibold text-[var(--color-accent-text)]">
                In one sentence
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-text-secondary)] [text-wrap:pretty]">
                Your team creates a private, single-use upload link. Someone
                outside your organization sends one file. It lands in your own
                cloud storage, and your team gets an email when it arrives.
              </p>

              {/* Sunken well with concentric geometry: 8px inner item radius + 8px padding = 16px container radius */}
              <div className="mt-6 space-y-2 rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-sunken)] p-2">
                {[
                  { icon: ShieldCheck, label: "One-time secure links" },
                  { icon: Cloud, label: "Files land in your own storage" },
                  { icon: Smartphone, label: "Works on phones & computers" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-[8px] border border-[var(--color-border-subtle)]/70 bg-[var(--color-bg-surface)] px-3 py-2.5 text-sm font-medium text-[var(--color-text-primary)] shadow-2xs"
                  >
                    <item.icon className="h-4 w-4 shrink-0 text-[var(--color-accent-text)]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* ==================================================================
            2. CAPABILITIES SECTION (WHAT IT DOES)
            ================================================================== */}
        <section className="mx-auto w-full max-w-5xl px-6 py-16 md:px-10">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-accent-text)]">
              Core capabilities
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl [text-wrap:balance]">
              What it does
            </h2>
            <p className="max-w-2xl text-[var(--color-text-secondary)] [text-wrap:pretty]">
              The same portal can collect signed forms, intake documents, photos,
              or recordings. These are the parts every deployment shares.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="surface-card rounded-[24px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-2xs transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-border)]"
                >
                  <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)] [text-wrap:pretty]">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ==================================================================
            3. GMA CLINICAL PRODUCTION WORKFLOW + INTERACTIVE STEPPER
            ================================================================== */}
        <section className="border-y border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/40">
          <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-10 space-y-10">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-accent-text)]">
                <FileCheck className="h-4 w-4 text-[var(--color-accent-text)]" aria-hidden="true" />
                In use today · Clinical production
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl [text-wrap:balance]">
                GMA Parent Upload Portal for the DDA
              </h2>
              <p className="max-w-2xl text-[var(--color-text-secondary)] [text-wrap:pretty]">
                Right now the portal is deployed as a{" "}
                <strong className="font-semibold text-[var(--color-text-primary)]">
                  General Movements Assessment Parent Upload Portal
                </strong>{" "}
                for clinic staff at the Developmental Disabilities Association.
                It collects GMA videos from parents through a temporary link; the
                clinic gets the video in OneDrive—named correctly and ready to
                review.
              </p>
            </div>

            {/* Interactive 4-Stage Workflow Stepper */}
            <GmaWorkflowStepper />

            {/* 4-Card Overview Progression */}
            <div className="space-y-4 pt-4">
              <h3 className="text-sm font-semibold tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
                Workflow Overview At A Glance
              </h3>
              <ol className="grid gap-4 md:grid-cols-2">
                {steps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <li
                      key={step.title}
                      className="surface-card rounded-[24px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-2xs"
                    >
                      <div className="mb-4 flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent-solid)] font-mono text-xs font-bold tabular-nums text-[var(--color-text-on-accent)]">
                          {step.number}
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <h4 className="text-lg font-semibold text-[var(--color-text-primary)]">
                        {step.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)] [text-wrap:pretty]">
                        {step.body}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        {/* ==================================================================
            4. ROLE-BASED DOCUMENTATION & PERMANENT DARK-CANOPY SPOTLIGHT CARD
            ================================================================== */}
        <section className="mx-auto w-full max-w-5xl px-6 py-16 md:px-10">
          <div className="grid gap-8 lg:grid-cols-12 items-stretch">
            {/* Left Column: Role-Based Documentation Links (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-accent-text)]">
                  Documentation By Role
                </p>
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-3xl [text-wrap:balance]">
                  Who is this for?
                </h2>
              </div>

              <div className="space-y-3 pt-2">
                <AudienceCard
                  title="Organization leaders"
                  body="See whether a private-link upload portal fits how your team collects files today."
                  destinationCue="Read leadership overview"
                  href="/apps/upload/docs/for-organizations"
                />
                <AudienceCard
                  title="Operations & program staff"
                  body="Learn the flow in plain language—create a link, someone uploads, the file lands in your storage."
                  destinationCue="Read staff workflow guide"
                  href="/apps/upload/docs/how-it-works"
                />
                <AudienceCard
                  title="Technical buyers"
                  body="Architecture concepts, API patterns, Azure, Redis, and what to plan for in a deployment."
                  destinationCue="Read technical architecture"
                  href="/apps/upload/docs/technical"
                />
              </div>
            </div>

            {/* Right Column: Permanent Dark-Canopy Spotlight Card (5 cols) */}
            {/* FIXES v1 BUG: In v1, bg-forest text-cream inverted in dark mode to pale mint (#bfe0c8). */}
            {/* In UI v2, uses --color-bg-spotlight (--fern-900) so it stays rich canopy green in BOTH Light & Dark mode! */}
            <div className="lg:col-span-5 rounded-[28px] border border-[var(--fern-800)] bg-[var(--color-bg-spotlight)] p-7 sm:p-8 text-[var(--color-text-on-spotlight)] shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[var(--stone-50)] [text-wrap:balance]">
                  Why teams like it
                </h2>
                <ul className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--stone-200)] [text-wrap:pretty]">
                  <li>
                    <strong className="font-semibold text-[var(--stone-50)]">No sender accounts.</strong>{" "}
                    Temporary links mean the people uploading never need logins or
                    passwords.
                  </li>
                  <li>
                    <strong className="font-semibold text-[var(--stone-50)]">Files stay with you.</strong>{" "}
                    Uploads go straight into your own connected cloud storage—not
                    a mystery third-party vault.
                  </li>
                  <li>
                    <strong className="font-semibold text-[var(--stone-50)]">Names stay tidy.</strong> Each
                    file is named from the details you collect, automatically.
                  </li>
                  <li>
                    <strong className="font-semibold text-[var(--stone-50)]">Single use.</strong> After a
                    successful upload, the link stops working. No accidental
                    re-uploads.
                  </li>
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  href="/apps/upload/docs"
                  className="btn-press inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--fern-200)] px-5 py-3 text-sm font-semibold text-[var(--stone-950)] shadow-xs transition-[background-color,transform] duration-150 hover:bg-[var(--stone-50)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
                >
                  Open documentation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            5. CUSTOM DEPLOYMENT BANNER
            ================================================================== */}
        <section className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/40">
          <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-10">
            <div className="surface-card rounded-[28px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-8 md:p-10 shadow-xs">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-medium tracking-tight text-[var(--color-text-primary)] md:text-3xl [text-wrap:balance]">
                Want a portal like this for your organization?
              </h2>
              <p className="mt-3 max-w-2xl text-[var(--color-text-secondary)] [text-wrap:pretty]">
                The DDA portal is one deployment of a reusable pattern. If your
                team collects files from people outside the organization—forms,
                documents, photos, recordings—fenna.tech can build a version
                tailored to your workflow, branding, and storage.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/apps/upload/docs/for-organizations"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-accent-solid)] px-5 py-3 text-sm font-semibold text-[var(--color-text-on-accent)] shadow-xs transition-[background-color,transform] duration-150 hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
                >
                  How it works for teams
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="mailto:support@fenna.tech"
                  className="inline-flex min-h-11 items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-[background-color,border-color,transform] duration-150 hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
                >
                  Email support@fenna.tech
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            6. PRIVACY & TERMS STRIP
            ================================================================== */}
        <section className="border-t border-[var(--color-border-subtle)]">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
            <div>
              <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">
                Privacy &amp; terms
              </h2>
              <p className="mt-1 max-w-xl text-sm text-[var(--color-text-secondary)]">
                How we handle information and the rules for using this portal.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/apps/upload/docs/privacy"
                className="inline-flex min-h-11 items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text-primary)] transition-[background-color,border-color,transform] duration-150 hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
              >
                Privacy
              </Link>
              <Link
                href="/apps/upload/docs/tos"
                className="inline-flex min-h-11 items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text-primary)] transition-[background-color,border-color,transform] duration-150 hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
              >
                Terms of service
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function AudienceCard({
  title,
  body,
  destinationCue,
  href,
}: {
  title: string;
  body: string;
  destinationCue: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="surface-card group block rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 shadow-2xs transition-[border-color,box-shadow,transform] duration-150 hover:border-[var(--color-border)] hover:shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.98]"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-text)] transition-colors">
          {title}
        </h3>
        <span className="text-xs font-semibold text-[var(--color-accent-text)] shrink-0 pt-0.5">
          {destinationCue} →
        </span>
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)] [text-wrap:pretty]">
        {body}
      </p>
    </Link>
  );
}
