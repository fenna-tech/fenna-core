import type { Metadata } from "next";
import { PageTitle, Pill, Prose, RuledList, Section, TEXT_LINK } from "@/components/page-parts";
import { SiteFrame } from "@/components/site-frame";
import { COMPANY_LINE, CONTACT_EMAIL, PRODUCTS } from "@/lib/site-nav";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why fenna.tech exists, what it makes, and how to reach us. fenna.tech is the software division of M2 Investments Corporation, a British Columbia company.",
  openGraph: {
    title: "About · fenna.tech",
    description: "Why fenna.tech exists, what it makes, and how to reach us.",
    url: "https://fenna.tech/about",
  },
};

/** The client's own public page for the portal (named with the client's OK, 8 Dec 2026). */
const PORTAL_PUBLIC_PAGE = "https://upload.develop.bc.ca";

export default function AboutPage() {
  return (
    <SiteFrame active="about">
      <PageTitle lines={["Why fenna.tech exists"]}>
        <div className="lg:col-span-3">
          <p>Marcus Fan</p>
          <p className="text-ink-soft">Founder</p>
        </div>
        <div className="max-w-[68ch] space-y-5 text-ink-soft lg:col-span-6">
          <p>
            As a summer project, I helped build a unified console for creating temporary upload
            links for a local developmental disabilities association. The goal was to help the
            association reach more families in the area and find out whether their children could
            benefit from early physiotherapy.
          </p>
          <p>
            I started fenna.tech with the same aim: to ease the workload of people who work hard to
            help others. It began with a simple web page and has grown into care-based apps built
            for daily use.
          </p>
          <p>
            The portal from this story is in use at the Developmental Disabilities Association.{" "}
            <a href={PORTAL_PUBLIC_PAGE} className={TEXT_LINK}>
              See the portal’s public page
            </a>
            .
          </p>
          <Pill href="/apps/upload#case-study">Read the case study</Pill>
        </div>
      </PageTitle>

      <Section id="make" lines={["What we make"]}>
        <RuledList
          items={PRODUCTS.map((p) => ({
            term: p.name,
            body: `${p.summary}.`,
            action: (
              <Pill href={p.href} aria-label={`Read more about ${p.name}`}>
                Read more
              </Pill>
            ),
          }))}
        />
      </Section>

      <Section
        id="work"
        lines={["Work with us"]}
        action={<Pill href={`mailto:${CONTACT_EMAIL}`}>Email us</Pill>}
      >
        <Prose>
          <p>
            We also build custom portals and tools for clinics and care organizations. Most start
            the way the Upload Portal did: one team with one job that takes too long. Tell us what
            it is, and we’ll say whether we can help and what it would take.
          </p>
          <p>
            Questions about a product, help with an app, or an idea for something we could build for
            your team: email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={TEXT_LINK}>
              {CONTACT_EMAIL}
            </a>
            . It’s our one public address.
          </p>
        </Prose>
      </Section>

      <Section id="company" lines={["Company details"]}>
        <Prose>
          <p>{COMPANY_LINE} fenna.tech is its software division.</p>
        </Prose>
      </Section>
    </SiteFrame>
  );
}
