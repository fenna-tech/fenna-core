import Link from "next/link";
import { LogoTile } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-page)] px-6 py-12 md:px-10 md:py-16">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 md:grid-cols-12">
        {/* Brand Column */}
        <div className="space-y-3 md:col-span-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          >
            <LogoTile className="h-7 w-7" />
            <span className="text-sm font-semibold tracking-tight text-[var(--color-text-primary)]">
              fenna.tech
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
            Focused clinical and care software built for clinics, caregivers,
            field teams, and independent practitioners.
          </p>
          <p className="pt-2 text-xs text-[var(--color-text-muted)]">
            © 2026 fenna.tech, registered trade name of M2 Investments Corporation.
          </p>
        </div>

        {/* Link Columns */}
        <nav
          aria-label="Footer navigation"
          className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-2 lg:grid-cols-4 md:col-span-7"
        >
          <div className="space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
              Products
            </p>
            <ul className="space-y-1 text-[var(--color-text-secondary)]">
              <li>
                <Link
                  href="/apps"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  All products
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/upload"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  Secure Upload Portal
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/navigate"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  NavigateMyDay
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/kineo"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  Kineō
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/install"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  Install hub
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
              Documentation
            </p>
            <ul className="space-y-1 text-[var(--color-text-secondary)]">
              <li>
                <Link
                  href="/apps/navigate"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  NavigateMyDay Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/kineo"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  Kineō Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/upload"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  Upload Portal Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/install"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  Install Hub
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
              Legal
            </p>
            <ul className="space-y-1 text-[var(--color-text-secondary)]">
              <li>
                <Link
                  href="/apps/navigate/privacy"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  NavigateMyDay Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/navigate/terms"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  NavigateMyDay Terms
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/kineo/privacy"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  Kineō Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/kineo/terms"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  Kineō Terms
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/upload/privacy"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  Upload Portal Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/upload/terms"
                  className="inline-flex min-h-9 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  Upload Portal Terms
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
              Company
            </p>
            <ul className="space-y-1 text-[var(--color-text-secondary)]">
              <li>
                <a
                  href="mailto:support@fenna.tech"
                  className="inline-flex min-h-9 items-center rounded-sm font-medium text-[var(--color-text-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  support@fenna.tech
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </footer>
  );
}
