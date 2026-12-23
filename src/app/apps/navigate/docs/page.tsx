import type { Metadata } from "next";
import Link from "next/link";
import { NavigateAppLogo } from "@/components/navigate-logo";
import { Pill, Prose, Section, TEXT_LINK } from "@/components/page-parts";
import { SiteFrame } from "@/components/site-frame";
import { PLATFORMS } from "@/lib/platforms";
import { CONTACT_EMAIL } from "@/lib/site-nav";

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
    <SiteFrame active="navigate" sub="docs">
      {/* Brand identity — strictly preserved for Google OAuth brand verification */}
      <section className="pt-12 lg:pt-20">
        <NavigateAppLogo />
        <p className="mt-8 text-ink-soft">{PLATFORMS.navigate.status}</p>
        <h1 className="mt-3 mb-10 font-display text-hero font-normal lg:mb-14">NavigateMyDay</h1>
        <div className="grid gap-8 border-t border-line pt-6 lg:grid-cols-9 lg:gap-0">
          <div className="lg:col-span-3">
            <p className="text-ink-soft">
              Published by{" "}
              <Link href="/" className={TEXT_LINK}>
                fenna.tech
              </Link>
              <br />
              <a href={`mailto:${CONTACT_EMAIL}`} className={TEXT_LINK}>
                {CONTACT_EMAIL}
              </a>
            </p>
            <div className="mt-6 flex flex-wrap gap-2 lg:flex-col lg:items-start">
              <Pill href="/apps/navigate/privacy">Privacy Policy</Pill>
              <Pill href="/apps/navigate/terms">Terms of Service</Pill>
            </div>
          </div>
          <div className="max-w-[68ch] space-y-5 text-ink-soft lg:col-span-6">
            <p>
              <strong className="font-medium text-ink">NavigateMyDay</strong> is an iOS app that helps
              you get to your next stop without hunting for addresses. It shows today’s calendar
              events that have locations, lets you save and pin the places you visit often, and opens
              turn-by-turn directions in one tap.
            </p>
            <p>
              You can connect <strong className="font-medium text-ink">Apple Calendar</strong>,{" "}
              <strong className="font-medium text-ink">Google Calendar</strong> or{" "}
              <strong className="font-medium text-ink">Microsoft Outlook</strong> so upcoming
              appointments appear on your dashboard. Saved places live on your device. When it’s time
              to leave, tap an event or a place to navigate.
            </p>
            <p className="bg-panel p-5 text-sm">
              <strong className="font-medium text-ink">Google API Disclosure: </strong>
              NavigateMyDay&apos;s use of information received from Google APIs will adhere to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                className={TEXT_LINK}
                rel="noopener noreferrer"
                target="_blank"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
          </div>
        </div>
      </section>

      <Section
        id="your-day"
        lines={["Your day, one tap", "from directions"]}
        action={<Pill href="/apps/navigate/install">Join the TestFlight beta</Pill>}
      >
        <Prose>
          <p>
            Your calendar knows when you need to be somewhere, and your maps app knows how to get
            there. NavigateMyDay connects the two, so your next stop is already on the dashboard.
          </p>
        </Prose>
        <ul className="mt-6 border-t border-line">
          {[
            "See today’s events with locations, ready to navigate",
            "Pin home, work, school and other places you go back to",
            "Open turn-by-turn directions without copying addresses",
            "Works with Apple Calendar, Google Calendar and Microsoft Outlook",
          ].map((line) => (
            <li key={line} className="border-b border-line py-4">
              {line}
            </li>
          ))}
        </ul>
      </Section>
    </SiteFrame>
  );
}
