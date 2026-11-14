import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-page)] px-6 py-10 md:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 text-sm text-[var(--color-text-secondary)] md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="font-medium text-[var(--color-text-primary)]">fenna.tech</p>
          <p className="text-xs text-[var(--color-text-muted)]">
            © 2026 fenna.tech, registered trade name of M2 Investments Corporation.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm"
        >
          <Link
            href="/apps"
            className="inline-flex min-h-11 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          >
            All apps
          </Link>
          <Link
            href="/apps/upload/docs"
            className="inline-flex min-h-11 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          >
            Upload docs
          </Link>
          <Link
            href="/apps/navigate/privacy"
            className="inline-flex min-h-11 items-center rounded-sm transition-colors duration-150 hover:text-[var(--color-accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          >
            Privacy
          </Link>
          <a
            href="mailto:support@fenna.tech"
            className="inline-flex min-h-11 items-center rounded-sm font-medium text-[var(--color-accent-text)] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          >
            support@fenna.tech
          </a>
        </nav>
      </div>
    </footer>
  );
}
