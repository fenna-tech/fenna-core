import Link from "next/link";
import { NavigateChrome } from "@/components/navigate-chrome";

export type TocItem = { id: string; title: string };

/** The privacy/support contact address. */
export function ContactEmail() {
  return (
    <a
      href="mailto:support@fenna.tech"
      className="font-medium text-forest underline-offset-2 hover:underline"
    >
      support@fenna.tech
    </a>
  );
}

export function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="font-medium break-words text-forest underline-offset-2 hover:underline"
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}

export function IntLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="font-medium text-forest underline-offset-2 hover:underline"
    >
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
    <section id={id} className="scroll-mt-6 space-y-3">
      <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function List({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5">{children}</ul>;
}

export function LegalDoc({
  active,
  title,
  effectiveDate,
  lastUpdated,
  toc,
  otherDoc,
  children,
}: {
  active: "privacy" | "tos";
  title: string;
  effectiveDate: React.ReactNode;
  lastUpdated: React.ReactNode;
  toc: TocItem[];
  otherDoc: { href: string; title: string };
  children: React.ReactNode;
}) {
  return (
    <NavigateChrome active={active}>
      <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 md:px-10 md:py-16">
        <p className="text-xs font-semibold tracking-[0.2em] text-moss uppercase">
          NavigateMyDay
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-ink-soft">
          Effective date: {effectiveDate}
          <br />
          Last updated: {lastUpdated}
        </p>
        <p className="mt-3 text-sm text-ink-soft">
          See also: <IntLink href={otherDoc.href}>{otherDoc.title}</IntLink>
        </p>

        <nav
          aria-label="Contents"
          className="mt-8 rounded-2xl border border-forest/10 bg-card p-5"
        >
          <p className="text-sm font-semibold text-ink">Contents</p>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm">
            {toc.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-forest underline-offset-2 hover:underline"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed break-words text-ink-soft">
          {children}
        </div>
      </article>
    </NavigateChrome>
  );
}
