import Link from "next/link";
import { TEXT_LINK } from "@/components/page-parts";
import { SiteFrame } from "@/components/site-frame";
import { CONTACT_EMAIL } from "@/lib/site-nav";

export type TocItem = { id: string; title: string };

/** The privacy/support contact address. */
export function ContactEmail() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className={TEXT_LINK}>
      {CONTACT_EMAIL}
    </a>
  );
}

export function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className={`break-words ${TEXT_LINK}`}
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}

export function IntLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={TEXT_LINK}>
      {children}
    </Link>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="space-y-4">
      <h2 className="font-display text-[1.75rem] leading-tight font-normal text-balance text-ink lg:text-[2rem]">
        {title}
      </h2>
      <div className="max-w-[68ch] space-y-4">{children}</div>
    </section>
  );
}

export function List({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5">{children}</ul>;
}

export function LegalDoc({
  product = "navigate",
  active,
  title,
  effectiveDate,
  lastUpdated,
  toc,
  otherDoc,
  children,
}: {
  product?: "navigate" | "upload" | "kineo";
  active: "privacy" | "tos";
  title: string;
  /** Omit for documents that only carry a "Last updated" date (kineō). */
  effectiveDate?: React.ReactNode;
  lastUpdated: React.ReactNode;
  toc: TocItem[];
  otherDoc: { href: string; title: string };
  children: React.ReactNode;
}) {
  return (
    <SiteFrame active={product} sub={active === "tos" ? "terms" : "privacy"}>
      <article>
        <h1 className="pt-18 pb-10 font-display text-hero font-normal text-balance lg:pt-24 lg:pb-14">
          {title}
        </h1>
        <div className="grid gap-12 border-t border-line pt-6 lg:grid-cols-9 lg:gap-0">
          <div className="text-sm text-ink-soft lg:col-span-3 lg:pr-8">
            <p>
              {effectiveDate != null ? (
                <>
                  Effective date: {effectiveDate}
                  <br />
                  Last updated: {lastUpdated}
                </>
              ) : (
                <>Last updated {lastUpdated}</>
              )}
            </p>
            <p className="mt-2">
              See also: <IntLink href={otherDoc.href}>{otherDoc.title}</IntLink>
            </p>
            <nav aria-label="Table of contents" className="mt-8">
              <p className="text-ink">Contents</p>
              <ol className="mt-2">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline lg:min-h-8"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
          <div className="min-w-0 space-y-12 break-words text-ink-soft lg:col-span-6">{children}</div>
        </div>
      </article>
    </SiteFrame>
  );
}
