import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { KineoDownloadButton } from "@/components/kineo-download";
import { TestFlightQrToggle } from "@/components/testflight-qr-toggle";
import { getQrSvgData } from "@/lib/qr-svg";
import { NAVIGATE_TESTFLIGHT_URL } from "@/lib/navigate-testflight";
import { NAVIGATE_APP_STORE_URL } from "@/lib/navigate-app-store";
import { KINEO_DOWNLOADS, MAC_REQUIREMENT } from "@/lib/kineo-downloads";
import { PLATFORMS } from "@/lib/platforms";

const description =
  "Download kineō, or pre-order NavigateMyDay on the App Store. The Upload Portal runs in your browser.";

export const metadata: Metadata = {
  title: "Downloads and betas",
  description,
  openGraph: {
    title: "Downloads and betas · fenna.tech",
    description,
    url: "https://fenna.tech/apps/install",
  },
};

/** Every kineō platform. A row without a link isn't available yet. */
const kineoPlatforms: { name: string; note: string; href?: string; action?: string }[] = [
  { name: "Mac", note: `${MAC_REQUIREMENT}.`, href: KINEO_DOWNLOADS.mac, action: "Download" },
  { name: "Windows", note: "Installer for 64-bit Windows.", href: KINEO_DOWNLOADS.windows, action: "Download" },
  { name: "Linux", note: "AppImage for 64-bit Linux.", href: KINEO_DOWNLOADS.linux, action: "Download" },
  { name: "iPhone", note: "Public beta through TestFlight.", href: KINEO_DOWNLOADS.iphone, action: "Join the beta" },
  { name: "Android", note: PLATFORMS.kineo.android },
];

const section = "border-t border-[var(--color-border-subtle)] py-12 md:py-16";
// Product names use the sans face, as on the home page: the display face's web font draws the ō in "kineō" with a loose macron.
const h2 = "text-2xl font-semibold leading-tight text-[var(--color-text-primary)] sm:text-3xl";
const body = "max-w-[32.5rem] text-base leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]";
const textLink =
  "text-[var(--color-accent-text)] underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-sm";
const primaryButton =
  "inline-flex min-h-11 items-center rounded-xl bg-[var(--color-accent-solid)] px-6 py-3 text-[15px] font-medium text-[var(--color-text-on-accent)] transition-colors duration-150 hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2";

function LinkRow({ links }: { links: { href: string; label: string }[] }) {
  return (
    <p className="mt-6 text-base text-[var(--color-text-secondary)]">
      {links.map((l, i) => (
        <span key={l.href}>
          {i > 0 && <span aria-hidden="true"> · </span>}
          <Link href={l.href} className={`whitespace-nowrap ${textLink}`}>{l.label}</Link>
        </span>
      ))}
    </p>
  );
}

export default function InstallPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-page)] text-[var(--color-text-primary)]">
      <SiteHeader active="install" />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-6 md:px-10">
        <section className="pt-10 pb-12 md:pt-24 md:pb-16">
          <div className="max-w-[40rem]">
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl [text-wrap:balance]">
              Downloads and betas
            </h1>
            <p className="mt-6 text-lg leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
              Download kineō, or join the NavigateMyDay beta on iPhone. The
              Upload Portal runs in your browser, so there’s nothing to install
              for it.
            </p>
          </div>
        </section>

        <section id="kineo" aria-labelledby="kineo-heading" className={`scroll-mt-24 ${section}`}>
          <h2 id="kineo-heading" className={h2}>kineō</h2>
          <p className={`mt-5 md:mt-6 ${body}`}>
            Notes and invoicing for physiotherapists. Your notes and invoices
            sync between your computer and your phone.
          </p>
          <KineoDownloadButton />
          <dl className="mt-6 max-w-[40rem]">
            {kineoPlatforms.map((p) => (
              <div
                key={p.name}
                className="grid gap-2 border-t border-[var(--color-border-subtle)] py-5 md:grid-cols-[160px_1fr] md:gap-8"
              >
                <dt className="text-lg font-medium text-[var(--color-text-primary)]">{p.name}</dt>
                <dd className="text-base leading-[1.6] text-[var(--color-text-secondary)]">
                  {p.note}
                  {p.href && (
                    <>
                      {" "}
                      <a href={p.href} aria-label={`${p.action} kineō for ${p.name}`} className={textLink}>
                        {p.action}
                      </a>
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <LinkRow
            links={[
              { href: "/apps/kineo", label: "About kineō" },
              { href: "/apps/kineo/privacy", label: "Privacy policy" },
            ]}
          />
        </section>

        <section id="navigate" aria-labelledby="navigate-heading" className={`scroll-mt-24 ${section}`}>
          <h2 id="navigate-heading" className={h2}>NavigateMyDay</h2>
          <p className={`mt-5 md:mt-6 ${body}`}>
            Today’s calendar stops and your go-to places, one tap from
            directions. On iPhone with iOS 16 or later. Out January 1, 2027:
            pre-order now and it downloads to your iPhone on launch day.
          </p>
          <a href={NAVIGATE_APP_STORE_URL} className={`mt-6 ${primaryButton}`}>
            Pre-order on the App Store
          </a>
          <p className={`mt-6 ${body}`}>
            Want it before then? The TestFlight beta is free.{" "}
            <a href={NAVIGATE_TESTFLIGHT_URL} className={textLink}>
              Join the TestFlight beta
            </a>
          </p>
          <TestFlightQrToggle url={NAVIGATE_TESTFLIGHT_URL} qr={getQrSvgData(NAVIGATE_TESTFLIGHT_URL)} />
          <LinkRow
            links={[
              { href: "/apps/navigate", label: "About NavigateMyDay" },
              { href: "/apps/navigate/docs", label: "Setup guide" },
              { href: "/apps/navigate/privacy", label: "Privacy policy" },
            ]}
          />
        </section>

        <section id="upload" aria-labelledby="upload-heading" className={`scroll-mt-24 ${section}`}>
          <h2 id="upload-heading" className={h2}>Upload Portal</h2>
          <p className={`mt-5 md:mt-6 ${body}`}>
            There’s nothing to install. People open it in any browser from a
            private, single-use link that your staff send them. Each portal is
            set up for one organization, so there’s no public sign-up.
          </p>
          <LinkRow
            links={[
              { href: "/apps/upload", label: "About Upload Portal" },
              { href: "/apps/upload/privacy", label: "Privacy policy" },
            ]}
          />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
