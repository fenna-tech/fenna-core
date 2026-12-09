import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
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

const section = "border-t border-[var(--color-border-subtle)] py-12 md:py-16";
const h2 =
  "font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl [text-wrap:balance]";
const body = "max-w-[32.5rem] text-base leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]";
const lead = "max-w-[32.5rem] text-lg leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]";
const textLink =
  "text-[var(--color-accent-text)] underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-sm";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-page)] text-[var(--color-text-primary)]">
      <SiteHeader active="about" />

      <main id="main-content" className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
          <div className="mx-auto max-w-[65ch]">
            <section className="pt-10 pb-12 md:pt-24 md:pb-20">
              <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl [text-wrap:balance]">
                Why fenna.tech exists
              </h1>
              <p className={`mt-6 ${lead}`}>
                As a summer project, I helped build a unified console for
                creating temporary upload links for a local developmental
                disabilities association. The goal was to help the association
                reach more families in the area and find out whether their
                children could benefit from early physiotherapy.
              </p>
              <p className={`mt-6 ${lead}`}>
                I started fenna.tech with the same aim: to ease the workload of
                people who work hard to help others. It began with a simple web
                page and has grown into care-based apps built for daily use.
              </p>
              <p className="mt-6 text-sm text-[var(--color-text-muted)]">
                Marcus Fan, founder
              </p>
              <p className={`mt-6 ${body}`}>
                The portal from this story is in use at the Developmental
                Disabilities Association.{" "}
                <a href={PORTAL_PUBLIC_PAGE} className={textLink}>
                  See the portal’s public page
                </a>
                <span aria-hidden="true"> · </span>
                <Link href="/apps/upload#case-study" className={textLink}>
                  Read the case study
                </Link>
              </p>
            </section>

            <section aria-labelledby="make" className={section}>
              <h2 id="make" className={h2}>What we make</h2>
              <ul className="mt-5 md:mt-6">
                {PRODUCTS.map((p) => (
                  <li
                    key={p.key}
                    className="grid gap-2 border-t border-[var(--color-border-subtle)] py-5 md:grid-cols-[160px_1fr] md:gap-8"
                  >
                    <Link
                      href={p.href}
                      className={`self-start text-lg font-medium ${textLink}`}
                    >
                      {p.name}
                    </Link>
                    <p className={body}>{p.summary}.</p>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="work" className={section}>
              <h2 id="work" className={h2}>Work with us</h2>
              <p className={`mt-5 md:mt-6 ${body}`}>
                We also build custom portals and tools for clinics and care
                organizations. Most start the way the Upload Portal did: one
                team with one job that takes too long. Tell us what it is, and
                we’ll say whether we can help and what it would take.
              </p>
            </section>

            <section aria-labelledby="company" className={section}>
              <h2 id="company" className={h2}>Company details</h2>
              <p className={`mt-5 md:mt-6 ${body}`}>
                {COMPANY_LINE} fenna.tech is its software division.
              </p>
            </section>

            <section aria-labelledby="contact" className={section}>
              <h2 id="contact" className={h2}>Contact</h2>
              <p className={`mt-5 md:mt-6 ${body}`}>
                Questions about a product, help with an app, or an idea for
                something we could build for your team: email us. It’s our one
                public address.
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-[var(--color-accent-solid)] px-6 py-3 text-[15px] font-medium text-[var(--color-text-on-accent)] transition-colors duration-150 hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
              >
                Email {CONTACT_EMAIL}
              </a>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
