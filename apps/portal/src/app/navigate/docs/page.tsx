import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NavigateAppLogo } from "@/components/navigate-logo";
import { NavigateChrome } from "@/components/navigate-chrome";

export const metadata: Metadata = {
  title: "NavigateMyDay",
  description:
    "NavigateMyDay is an iOS app that turns calendar events and saved places into one-tap directions. Connect Apple Calendar or Google Calendar, pin your go-to places, and leave when it’s time.",
  openGraph: {
    title: "NavigateMyDay",
    description:
      "Your calendar stops and go-to places, ready for one-tap directions.",
    url: "https://apps.fenna.tech/navigate/docs",
    images: [{ url: "/navigate/logo-120.png", width: 120, height: 120 }],
  },
};

export default function NavigateDocsPage() {
  return (
    <NavigateChrome active="docs">
      {/* Brand identity — kept plain for Google OAuth brand verification */}
      <section className="mx-auto w-full max-w-3xl px-6 py-14 md:px-10 md:py-16">
        <div className="flex flex-col items-start gap-6">
          <NavigateAppLogo />

          <div>
            <h1 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-ink md:text-5xl">
              NavigateMyDay
            </h1>
            <p className="mt-2 text-sm text-ink-soft">
              Published by{" "}
              <a
                href="https://fenna.tech"
                className="font-medium text-forest underline-offset-2 hover:underline"
              >
                fenna.tech
              </a>
              {" · "}
              <a
                href="mailto:support@fenna.tech"
                className="font-medium text-forest underline-offset-2 hover:underline"
              >
                support@fenna.tech
              </a>
            </p>
          </div>

          <div className="max-w-2xl space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <p>
              <strong className="text-ink">NavigateMyDay</strong> is an iOS app
              that helps you get to your next stop without hunting for
              addresses. It shows today’s calendar events that have locations,
              lets you save and pin the places you visit often, and opens
              turn-by-turn directions in one tap.
            </p>
            <p>
              You can connect{" "}
              <strong className="text-ink">Apple Calendar</strong> or{" "}
              <strong className="text-ink">Google Calendar</strong> so upcoming
              appointments appear on your dashboard. Saved places live on your
              device. When it’s time to leave, tap an event or a place to
              navigate.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/navigate/privacy"
              className="inline-flex items-center rounded-full border border-forest/20 bg-card px-5 py-2.5 text-sm font-semibold text-forest transition hover:bg-mist/60"
            >
              Privacy Policy
            </Link>
            <Link
              href="/navigate/tos"
              className="inline-flex items-center rounded-full border border-forest/20 bg-card px-5 py-2.5 text-sm font-semibold text-forest transition hover:bg-mist/60"
            >
              Terms of Service
            </Link>
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">
            NavigateMyDay&apos;s use of information received from Google APIs
            will adhere to the{" "}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              className="font-medium text-forest underline-offset-2 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>
        </div>
      </section>

      {/* Product advertising — below the branding / legal identity block */}
      <section className="border-t border-forest/10 bg-cream-deep/40">
        <div className="mx-auto w-full max-w-3xl px-6 py-14 md:px-10 md:py-16">
          <p className="text-xs font-semibold tracking-[0.2em] text-moss uppercase">
            Coming soon on iOS
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl text-ink md:text-3xl">
            Your day. One tap from directions.
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft">
            Calendars tell you when. Maps tell you how. NavigateMyDay bridges
            the two — so your next stop is already waiting on a calm dashboard.
          </p>

          <ul className="mt-8 space-y-3 text-sm leading-relaxed text-ink-soft">
            {[
              "See today’s events with locations, ready to navigate",
              "Pin home, work, school, and other places you revisit",
              "Open turn-by-turn directions without copying addresses",
              "Works with Apple Calendar and Google Calendar",
            ].map((line) => (
              <li key={line} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-moss" />
                {line}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="https://testflight.apple.com/join/5N9JMWnK"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink"
            >
              See beta on TestFlight
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/"
              className="inline-flex items-center rounded-full border border-forest/15 px-5 py-3 text-sm font-medium text-forest transition hover:bg-mist/60"
            >
              Browse other fenna apps
            </Link>
          </div>
        </div>
      </section>
    </NavigateChrome>
  );
}
