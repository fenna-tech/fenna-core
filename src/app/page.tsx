import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PLATFORMS } from "@/lib/platforms";
import { ABOUT_PAGE_LIVE, CONTACT_EMAIL, PRODUCTS } from "@/lib/site-nav";

const DISPLAY = "font-[family-name:var(--font-display)] font-medium text-[var(--color-text-primary)] [text-wrap:balance]";
const BODY = "max-w-[50ch] text-base leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]";
const TEXT_LINK =
  "inline-flex min-h-11 items-center text-[15px] font-medium text-[var(--color-accent-text)] underline underline-offset-4 decoration-1 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-sm";
const SHOT = "rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-surface)]";

/** Screenshots are live captures over made-up test data only. */
const ROWS: Record<
  (typeof PRODUCTS)[number]["key"],
  { note: string; src: string; width: number; height: number; alt: string; phone: boolean }
> = {
  upload: {
    note: "Built for the Developmental Disabilities Association.",
    src: "/home/upload-phone.png",
    width: 1179,
    height: 1977,
    alt: "The Upload Portal on a phone: an empty form where a family picks the recording date and adds one video.",
    phone: true,
  },
  navigate: {
    note: PLATFORMS.navigate.status,
    src: "/home/navigate-today.png",
    width: 1206,
    height: 2622,
    alt: "NavigateMyDay on an iPhone: the next stop with a leave-by time and a Directions button, with later stops below.",
    phone: true,
  },
  kineo: {
    note: `${PLATFORMS.kineo.status}. ${PLATFORMS.kineo.short}`,
    src: "/home/kineo-note.png",
    width: 2560,
    height: 1600,
    alt: "kineō on a desktop: a blank SOAP note for a made-up patient, with note templates beside it.",
    phone: false,
  },
};

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--color-bg-page)] text-[var(--color-text-primary)]">
      <SiteHeader active="home" />

      <main id="main-content" className="relative z-10 flex-1">
        <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 pt-12 pb-16 sm:pt-16 md:px-10 lg:grid-cols-12 lg:gap-14 lg:pt-20 lg:pb-24">
          <div className="space-y-6 lg:col-span-5">
            <h1 className={`${DISPLAY} text-4xl leading-[1.1] tracking-[-0.02em] md:text-5xl`}>
              Small apps for clinics and the people who work in them
            </h1>
            <p className={BODY}>
              fenna.tech makes software for clinics, care teams and independent
              practitioners. Each app does one job: collecting files from
              families, getting staff to their next visit, or writing notes and
              invoices.
            </p>
            <Link
              href="#products"
              className="inline-flex min-h-12 items-center rounded-xl bg-[var(--color-accent-solid)] px-6 text-[15px] font-semibold text-[var(--color-text-on-accent)] transition-colors duration-150 hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2"
            >
              See the products
            </Link>
          </div>
          <Image
            src="/home/kineo-home.png"
            width={2560}
            height={1600}
            priority
            sizes="(min-width: 1024px) 640px, 100vw"
            alt="kineō on a desktop, showing a list of made-up patients and visits ready to invoice."
            className={`${SHOT} w-full lg:col-span-7`}
          />
        </section>

        <section
          id="products"
          aria-labelledby="products-heading"
          className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-8 md:px-10"
        >
          <h2 id="products-heading" className={`${DISPLAY} text-3xl tracking-[-0.015em] md:text-4xl`}>
            What we make
          </h2>
          <ul className="mt-8">
            {PRODUCTS.map((product, i) => {
              const row = ROWS[product.key];
              return (
                <li
                  key={product.key}
                  className="grid grid-cols-1 items-center gap-8 border-t border-[var(--color-border-subtle)] py-8 md:grid-cols-2 md:gap-14 md:py-14"
                >
                  <div className={`space-y-3 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                    {/* Outfit, not Fraunces: Fraunces misplaces the macron in "kineō" */}
                    <h3 className="text-2xl font-semibold leading-tight text-[var(--color-text-primary)]">{product.name}</h3>
                    <p className={BODY}>{product.summary}.</p>
                    <p className="text-sm text-[var(--color-text-secondary)]">{row.note}</p>
                    <Link href={product.href} className={TEXT_LINK}>
                      Read about {product.name}
                    </Link>
                  </div>
                  <div className={`flex justify-center ${i % 2 === 1 ? "md:order-1" : ""}`}>
                    <Image
                      src={row.src}
                      width={row.width}
                      height={row.height}
                      sizes={row.phone ? "280px" : "(min-width: 768px) 540px, 100vw"}
                      alt={row.alt}
                      className={`${SHOT} ${row.phone ? "w-60 md:w-[280px]" : "w-full"}`}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section
          aria-labelledby="who-heading"
          className="mx-auto max-w-6xl px-6 md:px-10"
        >
          <div className="border-t border-[var(--color-border-subtle)] py-14 md:py-20">
            <h2 id="who-heading" className={`${DISPLAY} text-3xl tracking-[-0.015em] md:text-4xl`}>
              Who we are
            </h2>
            <p className={`${BODY} mt-4`}>
              fenna.tech is a small software studio in British Columbia, the
              software division of M2 Investments Corporation. We started by
              building a tool for one clinic and kept going.
            </p>
            <p className="mt-4 text-base text-[var(--color-text-secondary)]">
              Questions?{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className={TEXT_LINK}>
                {CONTACT_EMAIL}
              </a>
            </p>
            {ABOUT_PAGE_LIVE && (
              <Link href="/about" className={`${TEXT_LINK} mt-2`}>
                More about us
              </Link>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
