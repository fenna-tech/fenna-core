import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function NavigateChrome({
  children,
  active,
}: {
  children: React.ReactNode;
  active?: "docs" | "privacy" | "tos";
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-page)] text-[var(--color-text-primary)]">
      <SiteHeader active="navigate" />

      {/* Secondary sub-navigation bar for NavigateMyDay suite */}
      <nav
        aria-label="NavigateMyDay sub-navigation"
        className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/75 backdrop-blur-sm"
      >
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center gap-1.5 px-6 py-2.5 text-xs sm:text-sm md:px-10">
          <NavLink href="/apps/navigate/docs" active={active === "docs"}>
            NavigateMyDay
          </NavLink>
          <span className="px-1 text-[var(--color-text-muted)]" aria-hidden="true">
            ·
          </span>
          <NavLink href="/apps/navigate/privacy" active={active === "privacy"}>
            Privacy
          </NavLink>
          <NavLink href="/apps/navigate/terms" active={active === "tos"}>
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
