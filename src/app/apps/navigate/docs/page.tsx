import type { Metadata } from "next";
import Link from "next/link";
import { NavigateAppLogo } from "@/components/navigate-logo";
import { NavigateChrome } from "@/components/navigate-chrome";
import { PLATFORMS } from "@/lib/platforms";
import { StatusLabel } from "@/components/status-label";

export const metadata: Metadata = {
  title: "NavigateMyDay · fenna.tech",
  description:
    "NavigateMyDay is an iOS app that turns calendar events and saved places into one-tap directions. Connect Apple Calendar, Google Calendar or Microsoft Outlook, pin your go-to places, and leave when it’s time.",
  openGraph: {
    title: "NavigateMyDay · fenna.tech",
    description:
      "Your calendar stops and go-to places, ready for one-tap directions.",
    url: "https://fenna.tech/apps/navigate/docs",
    images: [{ url: "/navigate/logo-120.png", width: 120, height: 120 }],
  },
};

export default function NavigateDocsPage() {
  return (
    <NavigateChrome active="docs">
      {/* Brand identity — strictly preserved for Google OAuth brand verification */}
      <section className="mx-auto w-full max-w-3xl px-6 py-12 sm:py-16 md:px-10">
        <div className="flex flex-col items-start gap-6">
          <NavigateAppLogo />

          <div className="space-y-2">
            <StatusLabel>{PLATFORMS.navigate.status}</StatusLabel>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-5xl [text-wrap:balance]">
              NavigateMyDay
            </h1>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Published by{" "}
              <Link
                href="/"
                className="font-medium text-[var(--color-accent-text)] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-xs"
              >
                fenna.tech
              </Link>
              {" · "}
              <a
                href="mailto:support@fenna.tech"
                className="font-medium text-[var(--color-accent-text)] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-xs"
              >
                support@fenna.tech
              </a>
            </p>
          </div>

          <div className="max-w-[34rem] space-y-4 text-base leading-relaxed text-[var(--color-text-secondary)] [text-wrap:pretty]">
            <p>
              <strong className="text-[var(--color-text-primary)]">NavigateMyDay</strong> is an iOS app
              that helps you get to your next stop without hunting for
              addresses. It shows today’s calendar events that have locations,
              lets you save and pin the places you visit often, and opens
              turn-by-turn directions in one tap.
            </p>
            <p>
              You can connect{" "}
              <strong className="text-[var(--color-text-primary)]">Apple Calendar</strong>,{" "}
              <strong className="text-[var(--color-text-primary)]">Google Calendar</strong> or{" "}
              <strong className="text-[var(--color-text-primary)]">Microsoft Outlook</strong> so upcoming
              appointments appear on your dashboard. Saved places live on your
              device. When it’s time to leave, tap an event or a place to
              navigate.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/apps/navigate/privacy"
              className="btn-press inline-flex min-h-11 items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-text-primary)] shadow-2xs hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] transition-[background-color,border-color,transform] duration-150"
            >
              Privacy Policy
            </Link>
            <Link
              href="/apps/navigate/terms"
              className="btn-press inline-flex min-h-11 items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-text-primary)] shadow-2xs hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] transition-[background-color,border-color,transform] duration-150"
            >
              Terms of Service
            </Link>
          </div>

          <div className="max-w-2xl rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-4 text-xs leading-relaxed text-[var(--color-text-secondary)] [text-wrap:pretty]">
            <strong className="font-semibold text-[var(--color-text-primary)]">Google API Disclosure: </strong>
            NavigateMyDay&apos;s use of information received from Google APIs
            will adhere to the{" "}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              className="font-medium text-[var(--color-accent-text)] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-xs"
              rel="noopener noreferrer"
              target="_blank"
            >
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/40">
        <div className="mx-auto w-full max-w-3xl px-6 py-14 md:px-10 md:py-16">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-3xl [text-wrap:balance]">
            Your day, one tap from directions
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--color-text-secondary)] [text-wrap:pretty]">
            Your calendar knows when you need to be somewhere, and your maps app
            knows how to get there. NavigateMyDay connects the two, so your next
            stop is already on the dashboard.
          </p>

          <ul className="mt-8 space-y-3 text-sm leading-relaxed text-[var(--color-text-secondary)] [text-wrap:pretty]">
            {[
              "See today’s events with locations, ready to navigate",
              "Pin home, work, school and other places you go back to",
              "Open turn-by-turn directions without copying addresses",
              "Works with Apple Calendar, Google Calendar and Microsoft Outlook",
            ].map((line) => (
              <li key={line} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-text)]" aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/apps/navigate/install"
            className="mt-10 inline-flex min-h-11 items-center rounded-xl bg-[var(--color-accent-solid)] px-6 py-3 text-[15px] font-medium text-[var(--color-text-on-accent)] transition-colors duration-150 hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2"
          >
            Join the TestFlight beta
          </Link>
        </div>
      </section>
    </NavigateChrome>
  );
}
