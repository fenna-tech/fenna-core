import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { MENU_PRODUCTS, type PRODUCTS } from "@/lib/site-nav";

export type NavKey = "home" | (typeof PRODUCTS)[number]["key"] | "install" | "about";
export type SubPage = "docs" | "privacy" | "terms";

function Row({
  href,
  current,
  children,
}: {
  href: string;
  current: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`relative flex min-h-11 items-center border-t border-line pl-[21px] text-[15px] transition-colors duration-150 hover:text-ink ${
        current ? "text-ink" : "text-ink-soft"
      }`}
    >
      {current && <span aria-hidden="true" className="absolute left-0 size-1 bg-ink" />}
      {children}
    </Link>
  );
}

function NavList({ active, sub }: { active?: NavKey; sub?: SubPage }) {
  return (
    <ul>
      <li>
        <Row href="/" current={active === "home"}>
          Home
        </Row>
      </li>
      {MENU_PRODUCTS.map((p) => (
        <li key={p.key}>
          <Row href={p.href} current={active === p.key && !sub}>
            {p.name}
          </Row>
          {active === p.key && (
            <ul className="pl-5">
              {"docs" in p && (
                <li>
                  <Row href={p.docs} current={sub === "docs"}>
                    Setup guide
                  </Row>
                </li>
              )}
              <li>
                <Row href={p.privacy} current={sub === "privacy"}>
                  Privacy
                </Row>
              </li>
              <li>
                <Row href={p.terms} current={sub === "terms"}>
                  Terms
                </Row>
              </li>
            </ul>
          )}
        </li>
      ))}
      <li>
        <Row href="/apps/install" current={active === "install"}>
          Downloads
        </Row>
      </li>
      <li>
        <Row href="/about" current={active === "about"}>
          About
        </Row>
      </li>
    </ul>
  );
}

function Wordmark() {
  return (
    <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium">
      <LogoMark className="size-7" />
      fenna.tech
    </Link>
  );
}

/** A left column on wide screens, a top bar with a menu on small ones. */
export function SiteHeader({ active, sub }: { active?: NavKey; sub?: SubPage }) {
  return (
    <header data-bar className="sticky top-0 z-20 lg:static lg:col-span-3">
      <div className="flex items-center justify-between py-1.5 pr-3 pl-5 lg:hidden">
        <Wordmark />
        <MobileMenu>
          <nav aria-label="Main">
            <NavList active={active} sub={sub} />
          </nav>
        </MobileMenu>
      </div>

      <div className="relative hidden h-full px-4 after:absolute after:top-4 after:right-0 after:bottom-6 after:w-px after:bg-line lg:block">
        <div className="sticky top-2 pt-2">
          <Wordmark />
        </div>
        <nav aria-label="Main" className="sticky top-16 mt-[calc(var(--fold)-3.25rem)]">
          <NavList active={active} sub={sub} />
        </nav>
      </div>
    </header>
  );
}
