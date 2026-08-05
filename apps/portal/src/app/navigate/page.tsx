import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  MapPin,
  Navigation,
  Pin,
  Smartphone,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "NavigateMyDay",
  description:
    "Your calendar stops and go-to places, ready for one-tap directions. NavigateMyDay is the iOS app that turns a busy day into a clear next destination.",
};

const features = [
  {
    icon: CalendarDays,
    title: "Today’s events, ready to go",
    body: "Connect Apple Calendar or Google Calendar. Upcoming appointments with locations show up on your dashboard — tap once to navigate.",
  },
  {
    icon: Pin,
    title: "Your places, pinned",
    body: "Save the spots you visit again and again. Home, work, gym, school — pin favorites so they’re always one tap away.",
  },
  {
    icon: Navigation,
    title: "Directions in one tap",
    body: "Skip copying addresses into Maps. From an event or a saved place, open turn-by-turn navigation instantly.",
  },
  {
    icon: Clock,
    title: "A dashboard that keeps up",
    body: "See what’s next and where you usually go, side by side. Less app-switching when you’re already running late.",
  },
];

const steps = [
  {
    step: "1",
    title: "Connect your calendar",
    body: "Link Apple Calendar or Google Calendar so today’s events appear automatically.",
  },
  {
    step: "2",
    title: "Add the places you love",
    body: "Save go-to locations and pin the ones you need most. Search once, use forever.",
  },
  {
    step: "3",
    title: "Tap when it’s time to leave",
    body: "Open the app, pick an event or a place, and start navigating — that’s it.",
  },
];

export default function NavigateLandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <SiteHeader />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-forest/10">
          <div
            aria-hidden
            className="hero-glow pointer-events-none absolute inset-0"
          />
          <div className="relative mx-auto grid w-full max-w-5xl items-center gap-12 px-6 py-16 md:grid-cols-[1.15fr_0.85fr] md:px-10 md:py-20">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <p className="text-xs font-semibold tracking-[0.2em] text-moss uppercase">
                  iOS app
                </p>
                <span className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-medium text-forest">
                  Coming soon
                </span>
              </div>
              <h1 className="font-[family-name:var(--font-display)] text-4xl leading-[1.08] text-ink md:text-5xl">
                Your day.
                <span className="block text-moss">One tap from directions.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
                <strong>NavigateMyDay</strong> turns calendar events and saved
                places into destinations you can leave for instantly — no
                address hunting, no app juggling, no “wait, where was that
                again?”
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="mailto:support@fenna.tech?subject=NavigateMyDay%20early%20access"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink"
                >
                  Get early access
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center rounded-full border border-forest/15 bg-card/60 px-5 py-3 text-sm font-medium text-forest transition hover:bg-card"
                >
                  See how it works
                </a>
              </div>
              <p className="mt-4 text-sm text-ink-soft">
                Free to try when we launch on the App Store. Built by{" "}
                <a
                  href="https://fenna.tech"
                  className="font-medium text-forest underline-offset-2 hover:underline"
                >
                  fenna.tech
                </a>
                .
              </p>
            </div>

            <PhonePreview />
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-6 py-16 md:px-10">
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-ink">
            Built for how you actually leave the house
          </h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Calendars tell you when. Maps tell you how. NavigateMyDay bridges
            the two — so your next stop is already waiting.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[1.5rem] border border-forest/10 bg-card p-6"
                >
                  <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-mist text-forest">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section
          id="how-it-works"
          className="scroll-mt-8 border-y border-forest/10 bg-cream-deep/40"
        >
          <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-10">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-moss uppercase">
              <Smartphone className="h-4 w-4" />
              How it works
            </div>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-ink">
              Three steps from “busy day” to “on my way”
            </h2>
            <p className="mt-3 max-w-2xl text-ink-soft">
              Set it up once. Every day after that, leaving gets simpler.
            </p>

            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {steps.map((item) => (
                <li
                  key={item.step}
                  className="rounded-[1.5rem] border border-forest/10 bg-card p-6"
                >
                  <span className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-forest text-xs font-bold text-cream">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-6 py-16 md:px-10">
          <div className="grid gap-8 md:grid-cols-[1fr_1.05fr] md:items-center">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl text-ink">
                Made for packed days
              </h2>
              <p className="mt-3 text-ink-soft">
                If your week is full of appointments, pickups, errands, and the
                same few places on repeat — this app is for you.
              </p>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ink-soft">
                {[
                  "Parents and caregivers juggling appointments and drop-offs",
                  "Anyone whose calendar is full of places, not just meetings",
                  "People tired of searching the same addresses every week",
                ].map((line) => (
                  <li key={line} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-moss" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.75rem] bg-forest p-8 text-cream md:p-10">
              <h2 className="font-[family-name:var(--font-display)] text-2xl">
                Why it feels different
              </h2>
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-cream/90">
                <li>
                  <strong className="text-cream">One home for your day.</strong>{" "}
                  Events and favorite places share a single calm screen.
                </li>
                <li>
                  <strong className="text-cream">Your calendars, already.</strong>{" "}
                  Works with Apple Calendar and Google Calendar — no new
                  schedule to maintain.
                </li>
                <li>
                  <strong className="text-cream">Leave in one tap.</strong> From
                  “I need to go” to turn-by-turn without the usual detour
                  through search.
                </li>
                <li>
                  <strong className="text-cream">Quiet by design.</strong> Clear
                  words, fewer taps — built for busy moments, not busywork.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="border-t border-forest/10 bg-cream-deep/40">
          <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-10">
            <div className="rounded-[1.75rem] border border-forest/10 bg-card p-8 text-center md:p-12">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-forest">
                <Navigation className="h-5 w-5" />
              </span>
              <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl text-ink md:text-3xl">
                Be first in line when we launch
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-ink-soft">
                NavigateMyDay is coming to iOS. Drop us a note and we’ll let you
                know when early access opens — no spam, just the launch.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="mailto:support@fenna.tech?subject=NavigateMyDay%20early%20access"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream transition hover:bg-ink"
                >
                  Request early access
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center rounded-full border border-forest/15 px-5 py-3.5 text-sm font-medium text-forest transition hover:bg-mist/60"
                >
                  Browse other fenna apps
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function PhonePreview() {
  return (
    <div className="relative mx-auto w-full max-w-[280px]">
      <div
        aria-hidden
        className="absolute -inset-8 rounded-full bg-[radial-gradient(circle_at_center,var(--glow),transparent_70%)] opacity-70 blur-2xl"
      />
      <div className="relative overflow-hidden rounded-[2.25rem] border-[6px] border-forest/90 bg-forest shadow-[0_30px_60px_-28px_rgba(31,61,43,0.65)]">
        <div className="bg-cream px-4 pb-5 pt-3">
          <div className="mx-auto mb-4 h-1.5 w-20 rounded-full bg-forest/20" />
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.16em] text-moss uppercase">
                Dashboard
              </p>
              <p className="font-[family-name:var(--font-display)] text-xl text-ink">
                Today
              </p>
            </div>
            <span className="rounded-full bg-mist px-2 py-1 text-[10px] font-medium text-forest">
              Live preview
            </span>
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl bg-[color:var(--moss)]/15 p-3">
              <p className="text-[11px] font-semibold text-forest">
                Upcoming events
              </p>
              <PreviewRow
                icon={CalendarDays}
                title="Pediatric visit"
                subtitle="2:30 · Clinic on Oak"
              />
              <PreviewRow
                icon={CalendarDays}
                title="Soccer practice"
                subtitle="5:00 · Riverside Field"
              />
            </div>

            <div className="rounded-2xl border border-forest/10 bg-card p-3">
              <p className="text-[11px] font-semibold text-forest">
                Pinned places
              </p>
              <PreviewRow
                icon={MapPin}
                title="Home"
                subtitle="Tap to navigate"
              />
              <PreviewRow
                icon={MapPin}
                title="Daycare"
                subtitle="Tap to navigate"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PreviewRow({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: typeof CalendarDays;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mt-2 flex items-center gap-2.5 rounded-xl bg-cream/80 px-2.5 py-2">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-mist text-forest">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-ink">{title}</p>
        <p className="truncate text-[10px] text-ink-soft">{subtitle}</p>
      </div>
      <Navigation className="h-3.5 w-3.5 shrink-0 text-moss" />
    </div>
  );
}
