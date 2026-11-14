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
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <SiteHeader />
      <nav
        aria-label="NavigateMyDay"
        className="border-b border-forest/10 bg-cream-deep/30"
      >
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center gap-1 px-6 py-2.5 text-sm md:px-10">
          <NavLink href="/apps/navigate/docs" active={active === "docs"}>
            NavigateMyDay
          </NavLink>
          <span className="px-1 text-ink-soft/40" aria-hidden>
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
      <main className="flex-1">{children}</main>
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
      className={`rounded-full px-3 py-1.5 transition ${
        active
          ? "bg-mist font-medium text-forest"
          : "text-ink-soft hover:bg-mist/70 hover:text-forest"
      }`}
    >
      {children}
    </Link>
  );
}
