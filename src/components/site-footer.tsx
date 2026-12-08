import Link from "next/link";
import { LogoTile } from "@/components/logo";
import {
  ABOUT_PAGE_LIVE,
  COMPANY_LINE,
  CONTACT_EMAIL,
  PRODUCTS,
} from "@/lib/site-nav";

const LINK =
  "inline-flex min-h-11 items-center rounded-sm text-sm text-[var(--color-text-secondary)] transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-page)] md:min-h-9";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-2 text-sm font-semibold text-[var(--color-text-primary)]">{title}</h2>
      <ul>{children}</ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-page)] px-6 pt-12 pb-8 md:px-10 md:pt-16 md:pb-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between md:gap-12">
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
            >
              <LogoTile />
              <span className="text-sm font-semibold tracking-tight text-[var(--color-text-primary)]">
                fenna.tech
              </span>
            </Link>
            <p className="max-w-[19rem] text-sm leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
              Small, focused software for clinics, care teams and independent
              practitioners in British Columbia.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:gap-12"
          >
            <Column title="Products">
              {PRODUCTS.map((p) => (
                <li key={p.key}>
                  <Link href={p.href} className={LINK}>
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/apps/install" className={LINK}>
                  Install
                </Link>
              </li>
            </Column>

            <Column title="Company">
              {ABOUT_PAGE_LIVE && (
                <li>
                  <Link href="/about" className={LINK}>
                    About
                  </Link>
                </li>
              )}
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
                  {CONTACT_EMAIL}
                </a>
              </li>
            </Column>

            <Column title="Legal">
              {PRODUCTS.map((p) => (
                <li key={p.key} className="flex items-center gap-3">
                  <span className="text-sm text-[var(--color-text-muted)]">{p.name}</span>
                  <Link
                    href={p.privacy}
                    className={LINK}
                    aria-label={`${p.name} privacy policy`}
                  >
                    Privacy
                  </Link>
                  <Link
                    href={p.terms}
                    className={LINK}
                    aria-label={`${p.name} terms of use`}
                  >
                    Terms
                  </Link>
                </li>
              ))}
            </Column>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--color-border-subtle)] pt-6 text-xs text-[var(--color-text-muted)] md:flex-row md:justify-between">
          <p className="[text-wrap:pretty]">{COMPANY_LINE}</p>
          <p>© 2026 M2 Investments Corporation</p>
        </div>
      </div>
    </footer>
  );
}
