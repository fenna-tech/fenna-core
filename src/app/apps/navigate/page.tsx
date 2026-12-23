import type { Metadata } from "next";
import Link from "next/link";
import { FeatureSection } from "@/components/feature-section";
import { Pill, ProductHero, Prose, Section, TEXT_LINK, type ListItem } from "@/components/page-parts";
import { ProductArt } from "@/components/product-art";
import { SiteFrame } from "@/components/site-frame";
import { NAVIGATE_APP_STORE_URL } from "@/lib/navigate-app-store";
import { PLATFORMS } from "@/lib/platforms";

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

const features: ListItem[] = [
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

export default function NavigatePage() {
  return (
    <SiteFrame active="navigate">
      <ProductHero
        art={<ProductArt product="navigate" priority />}
        eyebrow={`NavigateMyDay · ${PLATFORMS.navigate.status}`}
        lines={["Every stop on your schedule,", "one tap from directions"]}
        action={<Pill href={NAVIGATE_APP_STORE_URL}>Pre-order on the App Store</Pill>}
        note={
          <>
            <p>
              Out January 1, 2027. Pre-order now and it downloads to your iPhone on launch day. Needs
              iOS 16 or later.
            </p>
            <p className="mt-3">
              <Link href="/apps/navigate/docs" className={TEXT_LINK}>
                Read the setup guide
              </Link>{" "}
              or{" "}
              <a href="/apps/navigate/beta" className={TEXT_LINK}>
                try the TestFlight beta
              </a>
              .
            </p>
          </>
        }
      >
        NavigateMyDay puts your calendar appointments, pinned clinic locations and team places in one
        place on your iPhone. Clinicians and care staff on the road don’t have to copy addresses from
        one app to another.
      </ProductHero>

      <FeatureSection
        items={features}
        image={{
          src: "/navigate/places.png",
          width: 864,
          height: 1866,
          alt: "NavigateMyDay on an iPhone: a list of saved places with made-up addresses.",
        }}
      />

      <Section
        id="privacy"
        lines={["Privacy"]}
        action={<Pill href="/apps/navigate/privacy">Privacy policy</Pill>}
      >
        <Prose>
          <p>
            There’s no background tracking, no stored location history and no ad tracking.
            NavigateMyDay reads your calendar only to show your stops and open directions.
          </p>
        </Prose>
      </Section>
    </SiteFrame>
  );
}
