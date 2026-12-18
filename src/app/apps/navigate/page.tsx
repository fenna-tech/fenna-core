import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NavigateChrome } from "@/components/navigate-chrome";
import { DefinitionList } from "@/components/definition-list";
import { StatusLabel } from "@/components/status-label";
import { PLATFORMS } from "@/lib/platforms";
import { NAVIGATE_APP_STORE_URL } from "@/lib/navigate-app-store";

export const metadata: Metadata = {
  title: {
    absolute: "NavigateMyDay · fenna.tech",
  },
  description:
    "Your calendar stops and go-to clinic locations, each one tap from turn-by-turn directions on iOS. Sync Apple Calendar, Google Calendar or Microsoft Outlook, share place groups with your team, and leave on time.",
  openGraph: {
    title: "NavigateMyDay · fenna.tech",
    description:
      "Your calendar stops and go-to clinic locations, each one tap from turn-by-turn directions on iOS.",
    url: "https://fenna.tech/apps/navigate",
  },
};

const features = [
  {
    term: "Calendar sync",
    body: "Connect Apple Calendar, Google Calendar or Microsoft Outlook, and today’s appointments that have addresses show up in one daily list. Start directions from there without switching apps.",
  },
  {
    term: "Go-to places",
    body: "Save clinics, schools and other places you visit often on your device, so they’re always one tap away.",
  },
  {
    term: "Team places",
    body: "Share groups of locations with your care team, with roles for who can edit, so everyone works from the same addresses and site notes.",
  },
];

const section = "border-t border-[var(--color-border-subtle)] py-12 md:py-16";
const h2 =
  "font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl [text-wrap:balance]";
const body = "max-w-[32.5rem] text-base leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]";
const textLink =
  "text-[var(--color-accent-text)] underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-sm";

export default function NavigatePage() {
  return (
    <NavigateChrome active="overview">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <section className="grid items-center gap-10 pt-10 pb-12 md:grid-cols-[1fr_auto] md:gap-16 md:pt-24 md:pb-20">
          <div className="max-w-[40rem]">
            <StatusLabel>{PLATFORMS.navigate.status}</StatusLabel>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl [text-wrap:balance]">
              Every stop on your schedule, one tap from directions
            </h1>
            <p className="mt-6 text-lg leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
              NavigateMyDay puts your calendar appointments, pinned clinic
              locations and team places in one place on your iPhone.
              Clinicians and care staff on the road don’t have to copy
              addresses from one app to another.
            </p>
            <a
              href={NAVIGATE_APP_STORE_URL}
              className="mt-8 inline-flex min-h-11 items-center rounded-xl bg-[var(--color-accent-solid)] px-6 py-3 text-[15px] font-medium text-[var(--color-text-on-accent)] transition-colors duration-150 hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2"
            >
              Pre-order on the App Store
            </a>
            <p className="mt-4 text-sm text-[var(--color-text-secondary)]">
              Out January 1, 2027. Pre-order now and it downloads to your
              iPhone on launch day. Needs iOS 16 or later.
            </p>
            <p className="mt-2 text-base">
              <Link href="/apps/navigate/docs" className={textLink}>Read the setup guide</Link>
              <span aria-hidden="true" className="text-[var(--color-text-secondary)]"> · </span>
              <a href="/apps/navigate/beta" className={textLink}>Try the TestFlight beta</a>
            </p>
          </div>
          {/* Live capture over a test calendar with made-up appointments only. */}
          <Image
            src="/home/navigate-today.png"
            width={1206}
            height={2622}
            priority
            sizes="280px"
            alt="NavigateMyDay on an iPhone: the next stop with a leave-by time and a Directions button, with later stops below."
            className="mx-auto w-60 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] md:w-[280px]"
          />
        </section>

        <section aria-labelledby="features" className={section}>
          <h2 id="features" className={h2}>What it does</h2>
          <DefinitionList items={features} />
        </section>

        <section aria-labelledby="privacy" className={section}>
          <h2 id="privacy" className={h2}>Privacy</h2>
          <p className={`mt-5 md:mt-6 ${body}`}>
            There’s no background tracking, no stored location history and no ad
            tracking. NavigateMyDay reads your calendar only to show your stops
            and open directions.
          </p>
          <p className={`mt-4 ${body}`}>
            <Link href="/apps/navigate/privacy" className={textLink}>Privacy policy</Link>
          </p>
        </section>
      </div>
    </NavigateChrome>
  );
}
