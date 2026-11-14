import Link from "next/link";
import { LogoTile } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader({ active }: { active?: "apps" | "install" }) {
  return (
    <header className="border-b border-forest/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-4 md:px-10">
        <Link href="/apps" className="flex items-center gap-2.5">
          <LogoTile />
          <div className="leading-tight">
            <p className="text-sm font-semibold text-forest">fenna.tech</p>
            <p className="text-[11px] tracking-wide text-ink-soft uppercase">
              Apps
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-1 text-sm">
          <Link
            href="/apps"
            className={`rounded-full px-3 py-1.5 transition ${
              active === "apps"
                ? "bg-mist font-medium text-forest"
                : "text-ink-soft hover:bg-mist/70 hover:text-forest"
            }`}
          >
            All apps
          </Link>
          <Link
            href="/apps/install"
            className={`rounded-full px-3 py-1.5 transition ${
              active === "install"
                ? "bg-mist font-medium text-forest"
                : "text-ink-soft hover:bg-mist/70 hover:text-forest"
            }`}
          >
            Install
          </Link>
          <Link
            href="/"
            className="ml-1 hidden rounded-full px-3 py-1.5 text-ink-soft transition hover:bg-mist/70 hover:text-forest sm:inline-flex"
          >
            Company
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
