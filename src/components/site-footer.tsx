import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { Pill, SectionTitle } from "@/components/page-parts";
import { COMPANY_LINE, CONTACT_EMAIL, PRODUCTS } from "@/lib/site-nav";

const LINK =
  "inline-flex min-h-11 items-center underline-offset-4 hover:underline lg:min-h-8";

export function SiteFooter() {
  return (
    <footer className="mt-30 lg:mt-50">
      <SectionTitle lines={["Tell us which job takes too long", "and we’ll say if we can help"]} />
      <div className="grid gap-10 border-t border-line pt-6 pb-6 lg:grid-cols-9 lg:gap-0">
        <LogoMark className="-ml-[12%] w-56 text-tone-accent lg:col-span-4 lg:w-80" />
        <div className="lg:col-span-3 lg:col-start-5">
          <ul>
            <li>
              <Link href="/apps/install" className={LINK}>
                Downloads
              </Link>
            </li>
            <li>
              <Link href="/about" className={LINK}>
                About
              </Link>
            </li>
            {PRODUCTS.map((p) => (
              <li key={p.key} className="flex flex-wrap items-center gap-x-4">
                <span className="text-ink-soft">{p.name}</span>
                <Link href={p.privacy} className={LINK} aria-label={`${p.name} privacy policy`}>
                  Privacy
                </Link>
                <Link href={p.terms} className={LINK} aria-label={`${p.name} terms of use`}>
                  Terms
                </Link>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
          <p className="mt-8 max-w-[40ch] text-sm text-ink-soft">
            © 2026 M2 Investments Corporation. {COMPANY_LINE}
          </p>
        </div>
        <div className="lg:col-span-2 lg:text-right">
          <Pill href={`mailto:${CONTACT_EMAIL}`}>Email us</Pill>
        </div>
      </div>
    </footer>
  );
}
