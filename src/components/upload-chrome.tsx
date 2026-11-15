import Link from "next/link";
import { UploadCloud } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function UploadChrome({
  children,
  active,
}: {
  children: React.ReactNode;
  active?: "overview" | "privacy" | "tos";
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-page)] text-[var(--color-text-primary)]">
      <SiteHeader active="upload" />

      {/* Secondary sub-navigation bar for Secure Upload Portal */}
      <nav
        aria-label="Secure Upload Portal sub-navigation"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/75 backdrop-blur-sm"
      >
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center gap-1.5 px-6 py-2.5 text-xs sm:text-sm md:px-10">
          <Link
            href="/apps/upload"
            className="mr-1 inline-flex min-h-11 items-center gap-2 rounded-full pr-2 font-semibold tracking-tight text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          >
            <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[22%] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)] shadow-xs outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10">
              <UploadCloud className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>Secure Upload Portal</span>
          </Link>
          <span className="px-0.5 text-[var(--color-text-muted)]" aria-hidden="true">
            ·
          </span>
          <NavLink href="/apps/upload" active={active === "overview"}>
            Overview
          </NavLink>
          <NavLink href="/apps/upload/privacy" active={active === "privacy"}>
            Privacy
          </NavLink>
          <NavLink href="/apps/upload/terms" active={active === "tos"}>
            Terms
          </NavLink>
        </div>
      </nav>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <SiteFooter />
    </div>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`inline-flex min-h-11 items-center rounded-full px-3 py-1.5 font-medium transition-[background-color,color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] ${
        active
          ? "bg-[var(--color-accent-subtle)] font-semibold text-[var(--color-accent-text)]"
          : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-surface)] hover:text-[var(--color-text-primary)]"
      }`}
    >
      {children}
    </Link>
  );
}
