import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { NavigateChrome } from "@/components/navigate-chrome";
import { NavigateIcon } from "@/components/navigate-logo";
import { NavigateRoutePreview } from "@/components/navigate-route-preview";

export const metadata: Metadata = {
  title: {
    absolute: "NavigateMyDay · fenna.tech",
  },
  description:
    "Your calendar stops and go-to clinic locations, organized for one-tap turn-by-turn directions on iOS. Sync Apple or Google Calendar, share team place groups, and leave on time.",
  openGraph: {
    title: "NavigateMyDay · fenna.tech",
    description:
      "Your calendar stops and go-to clinic locations, organized for one-tap turn-by-turn directions on iOS.",
    url: "https://fenna.tech/apps/navigate",
  },
};

const capabilities = [
  {
    icon: Calendar,
    title: "Calendar Sync",
    body: "Connect Apple Calendar or Google Calendar so today's appointments with addresses appear in one clean daily list—ready to launch without switching apps.",
  },
  {
    icon: MapPin,
    title: "Pinned Go-To Places",
    body: "Save clinics, schools, and recurring visit sites directly on your device so frequent destinations are always one tap away.",
  },
  {
    icon: Users,
    title: "Shared Team Place Groups",
    body: "Maintain delta-synced location groups with role-based permissions so care teams stay aligned on approved addresses and site notes.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy First",
    body: "No background tracking, no persistent location history, and no ad telemetry. Calendar data stays scoped to showing your stops and opening directions.",
  },
];

export default function NavigateOverviewPage() {
  return (
    <NavigateChrome active="overview">
      {/* ==================================================================
          1. EDITORIAL HERO + VISUAL ROUTE PREVIEW
          ================================================================== */}
      <section className="relative border-b border-[var(--color-border-subtle)]">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-12 sm:py-16 md:px-10 lg:grid-cols-12 lg:gap-12 lg:py-20">
          {/* Left Column (7 cols) */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-4">
              <NavigateIcon size={64} />
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-warning-subtle)] px-3 py-1 text-xs font-semibold text-[var(--color-warning-text)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--color-warning-text)]"
                  aria-hidden="true"
                />
                iOS Public Beta · TestFlight
              </div>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl [text-wrap:balance]">
              Every stop on your schedule, one tap from directions.
            </h1>

            <p className="max-w-[54ch] text-base leading-[1.6] text-[var(--color-text-secondary)] sm:text-lg [text-wrap:pretty]">
              NavigateMyDay brings together your daily calendar appointments,
              pinned clinic locations, and shared team place groups on iPhone—so
              mobile clinicians and care staff never have to copy and paste
              addresses between apps.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="/apps/navigate/install"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-cta-primary-bg)] px-6 py-3 text-sm font-semibold text-[var(--color-cta-primary-text)] shadow-[var(--shadow-card)] transition-[background-color,transform] duration-150 hover:bg-[var(--color-cta-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
              >
                Join iOS TestFlight Beta
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="/apps/navigate/docs"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-[background-color,border-color,transform] duration-150 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
              >
                Read guide
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Framed Route Preview (5 cols) */}
          <div className="lg:col-span-5">
            <NavigateRoutePreview />
          </div>
        </div>
      </section>

      {/* ==================================================================
          2. 4-CARD CAPABILITIES GRID
          ================================================================== */}
      <section className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20 md:px-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
            Built for field &amp; clinic days
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.015em] text-[var(--color-text-primary)] sm:text-4xl [text-wrap:balance]">
            Focused routing without the clutter.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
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
          3. BOTTOM CTA STRIP
          ================================================================== */}
      <section className="border-t border-[var(--color-separator)] bg-[var(--color-bg-subtle)]/50">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between md:px-10 md:py-16">
          <div className="max-w-xl space-y-1.5">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[var(--color-text-primary)] sm:text-3xl">
              Try NavigateMyDay on iPhone
            </h2>
            <p className="text-sm leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
              Available free during public beta on TestFlight for iOS 17 and
              later.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/apps/navigate/install"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-cta-primary-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--color-cta-primary-text)] transition-[background-color,transform] duration-150 hover:bg-[var(--color-cta-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
            >
              Join iOS TestFlight Beta
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href="/apps/navigate/docs"
              className="inline-flex min-h-11 items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition hover:bg-[var(--color-bg-subtle)] hover:border-[var(--color-border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
            >
              Read guide
            </Link>

            <Link
              href="/apps/navigate/privacy"
              className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-sm font-medium text-[var(--color-text-secondary)] underline-offset-4 hover:text-[var(--color-text-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/apps/navigate/terms"
              className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-sm font-medium text-[var(--color-text-secondary)] underline-offset-4 hover:text-[var(--color-text-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </section>
    </NavigateChrome>
  );
}
