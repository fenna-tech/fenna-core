import Link from "next/link";
import { Plus } from "lucide-react";
import { GetStarted, type Guide } from "@/components/get-started";
import { IconGrid } from "@/components/icon-grid";
import { Circle, Lines, PageTitle, Pill, SectionTitle } from "@/components/page-parts";
import { PinnedStory } from "@/components/pinned-story";
import { PortalWorkflow } from "@/components/portal-workflow";
import { ProductArt } from "@/components/product-art";
import { SiteFrame } from "@/components/site-frame";
import { NAVIGATE_APP_STORE_URL } from "@/lib/navigate-app-store";
import { PLATFORMS } from "@/lib/platforms";
import { CONTACT_EMAIL, PRODUCTS } from "@/lib/site-nav";

type Point = { term: string; body: string };

const STORIES: Record<(typeof PRODUCTS)[number]["key"], { lines: string[]; points: Point[] }> = {
  upload: {
    lines: ["Collect sensitive files", "without the hassle"],
    points: [
      {
        term: "One private link",
        body: "Staff make a link for one person. It takes one file, then stops working.",
      },
      {
        term: "Nothing to install",
        body: "The link opens in any browser, with no app and no account.",
      },
      {
        term: "Straight to OneDrive",
        body: "Files land in a folder your organization owns, named from the details staff entered.",
      },
      {
        term: "In use today",
        body: "The Developmental Disabilities Association has used it with families since summer 2026.",
      },
    ],
  },
  navigate: {
    lines: ["Every stop on your schedule,", "one tap from directions"],
    points: [
      {
        term: "Calendar sync",
        body: "Connect Apple Calendar, Google Calendar or Microsoft Outlook to see today’s appointments that have addresses.",
      },
      {
        term: "Go-to places",
        body: "Save clinics, schools and other places you visit often.",
      },
      {
        term: "Team places",
        body: "Share groups of locations with your care team, with roles for who can edit.",
      },
      {
        term: "Pre-order on the App Store",
        body: "Out January 1. For iPhone with iOS 16 or later.",
      },
    ],
  },
  kineo: {
    lines: ["Less paperwork,", "more patients"],
    points: [
      {
        term: "Visit notes",
        body: "Type or dictate today’s note, or copy your last one to start from.",
      },
      {
        term: "Invoicing",
        body: "Put one or more visits on an invoice, send it, and record the payment.",
      },
      {
        term: "Works offline",
        body: "Notes and invoices stay on your computer and phone, and sync when you’re back online.",
      },
      { term: "In beta", body: PLATFORMS.kineo.sentence },
    ],
  },
};

const CASE_STUDY: Point[] = [
  {
    term: "What they needed",
    body: "The Developmental Disabilities Association’s infant development clinic relies on short videos that parents film at home. Email was slow, and the files were often too large to send.",
  },
  {
    term: "What we built",
    body: "Staff create a link for each family. Parents upload from their phone, and the video lands in the clinic’s OneDrive, named the way the clinic files its records.",
  },
  {
    term: "How it’s going",
    body: "The clinic has used it with families since summer 2026.",
  },
];

const GUIDES: Guide[] = [
  {
    name: "NavigateMyDay",
    steps: [
      {
        title: "Pre-order on the App Store",
        body: "Out January 1. It downloads to your iPhone on launch day.",
        link: { href: NAVIGATE_APP_STORE_URL, label: "Open the App Store" },
      },
      {
        title: "Connect your calendar",
        body: "Today’s appointments that have addresses show up in one list.",
      },
      {
        title: "Tap a stop for directions",
        body: "Turn-by-turn directions open from the stop.",
      },
    ],
  },
  {
    name: "kineō",
    steps: [
      {
        title: "Download the beta",
        body: "It runs on Mac, Windows, Linux and iPhone.",
        link: { href: "/apps/install#kineo", label: "Download kineō" },
      },
      {
        title: "Write a visit note",
        body: "Find your patient, then type or dictate today’s note.",
      },
      {
        title: "Put the visit on an invoice",
        body: "Send it, and record the payment when it comes in.",
      },
    ],
  },
  {
    name: "Upload Portal",
    steps: [
      {
        title: "Email us",
        body: "Tell us what you collect and who sends it.",
        link: { href: `mailto:${CONTACT_EMAIL}`, label: "Email us" },
      },
      {
        title: "We set it up with you",
        body: "We connect the portal to your Microsoft 365 account and a folder you choose.",
      },
      {
        title: "Staff send their first link",
        body: "Each link is for one person and takes one file.",
      },
    ],
  },
];

const QUESTIONS: { q: string; a: string }[] = [
  {
    q: "Where do my files and notes go?",
    a: "Upload Portal files go to your organization’s OneDrive. kineō keeps notes and invoices on your own devices first, then syncs them over an encrypted connection. NavigateMyDay keeps your saved places on your phone, unless you share them with your team.",
  },
  {
    q: "Does NavigateMyDay track where I go?",
    a: "No. There’s no background tracking, no stored location history and no ad tracking. It reads your calendar only to show your stops and open directions.",
  },
  {
    q: "What do the apps run on?",
    a: `The Upload Portal opens in any browser. NavigateMyDay is for iPhone with iOS 16 or later. kineō is in beta. ${PLATFORMS.kineo.sentence}`,
  },
  {
    q: "Does kineō send insurance claims?",
    a: "No. Your patients handle their own payment and insurance claims. kineō keeps a record of what’s been paid for your taxes.",
  },
  {
    q: "Can you build something for our team?",
    a: "Yes. We build custom portals and tools for clinics and care organizations. Email us about the job that takes too long, and we’ll say whether we can help and what it would take.",
  },
];

const CHANGES = [
  ["Emailing a video that’s too large to send", "Upload it from a private link"],
  ["Copying addresses from one app to another", "Tap a stop for directions"],
  ["Starting every visit note from scratch", "Start from a copy of your last one"],
];

export default function HomePage() {
  return (
    <SiteFrame active="home">
      <PageTitle lines={["We know you’re busy.", "We’re here to make sure you stay moving."]}>
        <div className="lg:col-span-5">
          <Pill href="#products">See the products</Pill>
        </div>
        <ol className="space-y-6 lg:col-span-4 lg:col-start-6">
          {PRODUCTS.map((product, i) => (
            <li key={product.key} className="flex gap-5">
              <Circle>{i + 1}</Circle>
              <div>
                <Link href={product.href} className="underline-offset-4 hover:underline">
                  {product.name}
                </Link>
                <p className="mt-1 max-w-[34ch] text-ink-soft">{product.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </PageTitle>

      <section id="products" aria-label="Products" className="mt-30 lg:mt-50">
        <PinnedStory>
          {PRODUCTS.map((product, i) => {
            const story = STORIES[product.key];
            return (
              <article key={product.key} aria-labelledby={`story-${product.key}`}>
                <h2
                  id={`story-${product.key}`}
                  className="mb-8 font-display text-section font-normal text-balance"
                >
                  <Lines lines={story.lines} />
                </h2>
                <ProductArt product={product.key} />
                <div className="mt-6 grid gap-8 lg:grid-cols-9 lg:gap-0">
                  <div className="lg:col-span-3">
                    <p className="flex gap-10">
                      <span aria-hidden="true" className="text-ink-soft tabular-nums">
                        0{i + 1} / 0{PRODUCTS.length}
                      </span>
                      {product.name}
                    </p>
                    <div className="mt-4">
                      <Pill href={product.href} aria-label={`Read more about ${product.name}`}>
                        Read more
                      </Pill>
                    </div>
                  </div>
                  <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-6">
                    {story.points.map((point) => (
                      <div key={point.term}>
                        <dt>{point.term}</dt>
                        <dd className="mt-1 max-w-[44ch] text-ink-soft">{point.body}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            );
          })}
        </PinnedStory>
      </section>

      <section aria-labelledby="clinic" className="mt-30 lg:mt-50">
        <SectionTitle id="clinic" lines={["How one clinic collects", "videos from families"]} />
        <div className="grid gap-12 border-t border-line pt-6 lg:grid-cols-9 lg:gap-0">
          <div className="lg:col-span-5 lg:pr-4">
            <PortalWorkflow />
          </div>
          <div className="lg:col-span-3 lg:col-start-7">
            <dl className="space-y-6">
              {CASE_STUDY.map((item) => (
                <div key={item.term}>
                  <dt>{item.term}</dt>
                  <dd className="mt-1 text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <Pill href="/apps/upload#case-study">Read the case study</Pill>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="get" className="mt-30 lg:mt-50">
        <SectionTitle id="get" lines={["How to get each app"]} />
        <GetStarted guides={GUIDES} />
      </section>

      <section
        aria-labelledby="questions"
        className="mt-30 grid gap-12 lg:mt-50 lg:grid-cols-9 lg:gap-0"
      >
        <div className="hidden lg:col-span-4 lg:block">
          <IconGrid />
        </div>
        <div className="lg:col-span-4 lg:col-start-6">
          <SectionTitle id="questions" lines={["Questions"]} />
          {QUESTIONS.map((item, i) => (
            <details key={item.q} name="questions" open={i === 0} data-faq className="group border-t border-line last:border-b">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3">
                {item.q}
                <Plus
                  className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="pr-10 pb-6 text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="who" className="mt-30 lg:mt-50">
        <SectionTitle id="who" lines={["We started with one clinic", "and kept going"]} />
        <div className="grid gap-10 border-t border-line pt-6 lg:grid-cols-9 lg:gap-0">
          <div className="lg:col-span-4">
            <p className="max-w-[56ch] text-ink-soft">
              fenna.tech is a small software studio in British Columbia, the software division of M2
              Investments Corporation. We started by building a tool for one clinic. Now we make
              apps for clinics, care teams and independent practitioners.
            </p>
            <div className="mt-6">
              <Pill href="/about">More about us</Pill>
            </div>
          </div>
          <table className="w-full table-fixed border-separate border-spacing-x-1 border-spacing-y-0 text-left lg:col-span-4 lg:col-start-6">
            <thead>
              <tr>
                <th scope="col" className="px-4 pb-3 font-normal text-ink-soft">Before</th>
                <th scope="col" className="px-4 pb-3 font-normal">With our apps</th>
              </tr>
            </thead>
            <tbody>
              {CHANGES.map(([before, after]) => (
                <tr key={before} className="align-top">
                  <td className="border-b border-line bg-panel px-4 py-5 text-ink-soft">{before}</td>
                  <td className="border-b border-line bg-panel px-4 py-5">{after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </SiteFrame>
  );
}
