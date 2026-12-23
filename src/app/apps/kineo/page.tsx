import type { Metadata } from "next";
import { FeatureSection } from "@/components/feature-section";
import { Pill, ProductHero, Prose, Section, TEXT_LINK, type ListItem } from "@/components/page-parts";
import { ProductArt } from "@/components/product-art";
import { SiteFrame } from "@/components/site-frame";
import { PLATFORMS } from "@/lib/platforms";
import { CONTACT_EMAIL } from "@/lib/site-nav";

export const metadata: Metadata = {
  title: {
    absolute: "kineō · fenna.tech",
  },
  description:
    "Simple notes and invoicing for clinicians. kineō keeps visit notes and invoices on your computer and phone, works offline and syncs between your devices.",
  openGraph: {
    title: "kineō · fenna.tech",
    description: "Simple notes and invoicing for clinicians.",
    url: "https://fenna.tech/apps/kineo",
    images: [{ url: "/kineo/og.png", width: 1200, height: 630 }],
  },
};

const features: ListItem[] = [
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

export default function KineoPage() {
  return (
    <SiteFrame active="kineo">
      <ProductHero
        art={<ProductArt product="kineo" priority />}
        eyebrow={`kineō · ${PLATFORMS.kineo.status}`}
        lines={["Less paperwork,", "more patients"]}
        action={<Pill href="/apps/install#kineo">Download kineō</Pill>}
        note={PLATFORMS.kineo.sentence}
      >
        Simple notes and invoicing for clinicians in private practice. Write the visit note, put the
        visit on an invoice, and record the payment when it comes in.
      </ProductHero>

      <FeatureSection
        items={features}
        image={{
          src: "/home/kineo-home.png",
          width: 2560,
          height: 1600,
          alt: "kineō on a desktop, showing a list of made-up patients and visits ready to invoice.",
        }}
      />

      <Section id="who" lines={["Built for solo clinicians in BC"]}>
        <Prose>
          <p>
            kineō is made for health professionals in British Columbia who run their own practice,
            such as physiotherapists. It does two things, notes and invoices, and keeps everything
            else out of the way.
          </p>
          <p>
            Home shows who you’re seeing and what needs doing: visits ready to invoice, invoices not
            sent yet and invoices waiting on payment. Your patients handle their own payment and
            insurance claims; kineō keeps a record of what’s been paid for your taxes.
          </p>
        </Prose>
      </Section>

      <Section
        id="privacy"
        lines={["Privacy"]}
        action={<Pill href="/apps/kineo/privacy">Privacy policy</Pill>}
      >
        <Prose>
          <p>
            Your notes and invoices are stored on your own devices first and sync over an encrypted
            connection. Every record is locked to your account, so no one else using kineō can see
            your patients’ information. Sign-in is handled by Clerk, which only holds your login
            details; patient information never goes to Clerk. kineō never submits insurance claims
            or sends patient records anywhere for you.
          </p>
        </Prose>
      </Section>

      <Section id="questions" lines={["Questions"]}>
        <Prose>
          <p>
            kineō is in beta. Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={TEXT_LINK}>
              {CONTACT_EMAIL}
            </a>{" "}
            with questions, feedback or anything that doesn’t work.
          </p>
        </Prose>
      </Section>
    </SiteFrame>
  );
}
