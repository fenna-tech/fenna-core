import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Laptop,
  Monitor,
  Receipt,
  ShieldCheck,
  Smartphone,
  Terminal,
  WifiOff,
} from "lucide-react";
import { KineoChrome } from "@/components/kineo-chrome";
import { KineoIcon } from "@/components/kineo-logo";
import { KineoDownloadButton } from "@/components/kineo-download";
import { KINEO_DOWNLOADS, MAC_REQUIREMENT } from "@/lib/kineo-downloads";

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

const BETA_MAILTO = "mailto:support@fenna.tech?subject=Kine%C5%8D%20beta";

const capabilities = [
  {
    icon: FileText,
    title: "Visit notes",
    body: "Find your patient and write today’s note, by typing or dictating. Copy your last note to start from, or add to or replace an earlier one. Every visit keeps its own note and edit time.",
  },
  {
    icon: Receipt,
    title: "Invoicing",
    body: "Put one or more visits on an invoice, pick line items from your own price list and add tax if you need it. Preview it exactly as your patient will see it, send it, and record the payment when it comes in.",
  },
  {
    icon: WifiOff,
    title: "Works offline",
    body: "kineō keeps your notes and invoices on your computer and phone, so it works without a connection and syncs between your devices when you’re back online.",
  },
];

const privacyPoints = [
  "Your notes and invoices are stored on your own devices first, and sync over an encrypted connection.",
  "Every record is locked to your account. No one else using kineō can see or change your patients’ information.",
  "Sign-in is handled by Clerk, which holds your login details only. Patient information never goes to Clerk.",
  "kineō never submits insurance claims or sends patient records anywhere on your behalf.",
];

const platforms = [
  {
    icon: Laptop,
    name: "Mac",
    note: MAC_REQUIREMENT,
    href: KINEO_DOWNLOADS.mac,
    action: "Download",
  },
  {
    icon: Monitor,
    name: "Windows",
    note: "Installer for 64-bit Windows.",
    href: KINEO_DOWNLOADS.windows,
    action: "Download",
  },
  {
    icon: Terminal,
    name: "Linux",
    note: "AppImage for 64-bit Linux.",
    href: KINEO_DOWNLOADS.linux,
    action: "Download",
  },
  {
    icon: Smartphone,
    name: "iPhone",
    note: "Public beta through TestFlight.",
    href: KINEO_DOWNLOADS.iphone,
    action: "Join the public beta",
  },
  { icon: Smartphone, name: "Android", note: "From Google Play." },
];

/** Static, decorative note + invoice mock. kineō sky is scoped to this visual only. */
function KineoPreview() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-md space-y-3 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)] p-3 shadow-[var(--shadow-card)] sm:p-4"
    >
      {/* Visit note */}
      <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4 shadow-xs">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-2.5 py-1 text-[11px] font-semibold text-[#075985] dark:bg-[#0C4A6E] dark:text-[#7DD3FC]">
            <FileText className="h-3 w-3" aria-hidden="true" />
            Visit note
          </span>
          <span className="text-[11px] text-[var(--color-text-muted)]">Today · edited just now</span>
        </div>
        <p className="mt-3 text-sm font-semibold text-[var(--color-text-primary)]">Sample patient</p>
        <div className="mt-3 space-y-2">
          <div className="h-2 w-full rounded-full bg-[var(--color-border-subtle)]" />
          <div className="h-2 w-11/12 rounded-full bg-[var(--color-border-subtle)]" />
          <div className="h-2 w-4/5 rounded-full bg-[var(--color-border-subtle)]" />
          <div className="h-2 w-2/5 rounded-full bg-[var(--color-border-subtle)]" />
        </div>
      </div>

      {/* Invoice */}
      <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4 shadow-xs">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-2.5 py-1 text-[11px] font-semibold text-[#075985] dark:bg-[#0C4A6E] dark:text-[#7DD3FC]">
            <Receipt className="h-3 w-3" aria-hidden="true" />
            Invoice
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-warning-subtle)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-warning-text)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-warning-text)]" />
            Waiting on payment
          </span>
        </div>
        <dl className="mt-4 space-y-2 text-sm text-[var(--color-text-secondary)]">
          <div className="flex items-center justify-between gap-3">
            <dt>Treatment visit</dt>
            <dd className="tabular-nums">$90.00</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt>Treatment visit</dt>
            <dd className="tabular-nums">$90.00</dd>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-[var(--color-separator)] pt-2 font-semibold text-[var(--color-text-primary)]">
            <dt>Total</dt>
            <dd className="tabular-nums">$180.00</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export default function KineoOverviewPage() {
  return (
    <KineoChrome active="overview">
      {/* ==================================================================
          1. HERO + NOTE / INVOICE PREVIEW
          ================================================================== */}
      <section className="relative border-b border-[var(--color-border-subtle)]">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-12 sm:py-16 md:px-10 lg:grid-cols-12 lg:gap-12 lg:py-20">
          {/* Left Column (7 cols) */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-4">
              <KineoIcon size={64} />
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-warning-subtle)] px-3 py-1 text-xs font-semibold text-[var(--color-warning-text)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--color-warning-text)]"
                  aria-hidden="true"
                />
                Beta · Not in app stores yet
              </div>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl [text-wrap:balance]">
              Less paperwork, more patients.
            </h1>

            <p className="max-w-[54ch] text-base leading-[1.6] text-[var(--color-text-secondary)] sm:text-lg [text-wrap:pretty]">
              Simple notes and invoicing for physiotherapists.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={BETA_MAILTO}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-cta-primary-bg)] px-6 py-3 text-sm font-semibold text-[var(--color-cta-primary-text)] shadow-[var(--shadow-card)] transition-[background-color,transform] duration-150 hover:bg-[var(--color-cta-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
              >
                Join the beta
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="/apps/kineo/privacy"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-[background-color,border-color,transform] duration-150 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
              >
                Read the privacy policy
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: note + invoice preview (5 cols) */}
          <div className="lg:col-span-5">
            <KineoPreview />
          </div>
        </div>
      </section>

      {/* ==================================================================
          2. WHAT IT DOES
          ================================================================== */}
      <section className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20 md:px-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
            Notes &amp; invoicing
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.015em] text-[var(--color-text-primary)] sm:text-4xl [text-wrap:balance]">
            What it does
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-3xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-[var(--shadow-card)] transition-[border-color] duration-150 hover:border-[var(--color-border)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-medium text-[var(--color-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
                  {item.body}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* ==================================================================
          3. BUILT FOR SOLO PHYSIOS IN BC
          ================================================================== */}
      <section className="border-t border-[var(--color-separator)] bg-[var(--color-bg-subtle)]/50">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-14 sm:py-20 md:px-10 lg:grid-cols-12 lg:gap-12">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.015em] text-[var(--color-text-primary)] sm:text-4xl lg:col-span-5 [text-wrap:balance]">
            Built for solo physios in BC
          </h2>
          <div className="space-y-4 text-base leading-[1.6] text-[var(--color-text-secondary)] lg:col-span-7 [text-wrap:pretty]">
            <p>
              kineō is made for physiotherapists in British Columbia who run
              their own practice. It does two things, notes and invoices, and
              keeps everything else out of the way.
            </p>
            <p>
              Home shows who you’re seeing and what needs doing: visits ready to
              invoice, invoices not sent yet and invoices waiting on payment.
              Your patients handle their own payment and insurance claims; kineō
              keeps a record of what’s been paid for your taxes.
            </p>
            <p>
              It runs on your Mac, Windows or Linux computer and on your iPhone.
              Android is coming soon.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================
          4. YOUR PATIENTS' PRIVACY
          ================================================================== */}
      <section className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20 md:px-10">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.015em] text-[var(--color-text-primary)] sm:text-4xl [text-wrap:balance]">
              Your patients’ privacy
            </h2>
            <Link
              href="/apps/kineo/privacy"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full text-sm font-semibold text-[var(--color-accent-text)] underline underline-offset-4 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
            >
              Read the privacy policy
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <ul className="space-y-4 rounded-3xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-7">
            {privacyPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm leading-[1.6] text-[var(--color-text-secondary)] sm:text-base [text-wrap:pretty]"
              >
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
                  <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ==================================================================
          5. DOWNLOADS (button for the visitor's OS, then every platform)
          ================================================================== */}
      <section
        aria-labelledby="kineo-download-heading"
        className="border-t border-[var(--color-separator)] bg-[var(--color-bg-subtle)]/50"
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20 md:px-10">
          <div className="max-w-2xl space-y-2">
            <h2
              id="kineo-download-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.015em] text-[var(--color-text-primary)] sm:text-4xl [text-wrap:balance]"
            >
              Download kineō
            </h2>
            <p className="text-base leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
              Use it on your computer and your phone. Your notes and invoices
              sync between them.
            </p>
          </div>

          <KineoDownloadButton />

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {platforms.map((p) => {
              const Icon = p.icon;
              return (
                <li
                  key={p.name}
                  className="flex flex-col gap-3 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-card)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] text-[var(--color-text-primary)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-medium text-[var(--color-text-primary)]">
                      {p.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">{p.note}</p>
                  </div>
                  {p.href ? (
                    <a
                      href={p.href}
                      aria-label={`${p.action} for ${p.name}`}
                      className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition-[background-color,border-color,transform] duration-150 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
                    >
                      {p.action}
                      {p.name === "iPhone" ? (
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                      )}
                    </a>
                  ) : (
                    <span className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--color-warning-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--color-warning-text)]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--color-warning-text)]"
                        aria-hidden="true"
                      />
                      Coming soon
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ==================================================================
          6. JOIN THE BETA CTA STRIP
          ================================================================== */}
      <section className="border-t border-[var(--color-separator)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between md:px-10 md:py-16">
          <div className="max-w-xl space-y-1.5">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[var(--color-text-primary)] sm:text-3xl">
              Join the beta
            </h2>
            <p className="text-sm leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
              kineō isn’t in the app stores yet. Download it above, or email{" "}
              <a
                href="mailto:support@fenna.tech"
                className="font-medium text-[var(--color-accent-text)] underline underline-offset-2 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-xs"
              >
                support@fenna.tech
              </a>{" "}
              with questions or feedback.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BETA_MAILTO}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-cta-primary-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--color-cta-primary-text)] transition-[background-color,transform] duration-150 hover:bg-[var(--color-cta-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
            >
              Join the beta
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href="/apps/kineo/privacy"
              className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-sm font-medium text-[var(--color-text-secondary)] underline-offset-4 hover:text-[var(--color-text-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/apps/kineo/terms"
              className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-sm font-medium text-[var(--color-text-secondary)] underline-offset-4 hover:text-[var(--color-text-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </section>
    </KineoChrome>
  );
}
