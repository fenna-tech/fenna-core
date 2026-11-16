import Link from "next/link";
import { KineoChrome } from "@/components/kineo-chrome";
import { NavigateChrome } from "@/components/navigate-chrome";
import { UploadChrome } from "@/components/upload-chrome";

export type TocItem = { id: string; title: string };

/** The privacy/support contact address. */
export function ContactEmail() {
  return (
    <a
      href="mailto:support@fenna.tech"
      className="font-medium text-[var(--color-accent-text)] underline underline-offset-2 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-xs"
    >
      support@fenna.tech
    </a>
  );
}

export function ExtLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="font-medium break-words text-[var(--color-accent-text)] underline underline-offset-2 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-xs"
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}

export function IntLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-medium text-[var(--color-accent-text)] underline underline-offset-2 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-xs"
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
    <section id={id} className="scroll-mt-24 space-y-3">
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium tracking-tight text-[var(--color-text-primary)] [text-wrap:balance]">
        {title}
      </h2>
      <div className="space-y-3 text-[var(--color-text-secondary)] [text-wrap:pretty]">
        {children}
      </div>
    </section>
  );
}

export function List({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5 [text-wrap:pretty]">{children}</ul>;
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
  const Chrome =
    product === "upload"
      ? UploadChrome
      : product === "kineo"
        ? KineoChrome
        : NavigateChrome;
  const productLabel =
    product === "upload"
      ? "Secure Upload Portal"
      : product === "kineo"
        ? "kineō"
        : "NavigateMyDay";

  return (
    <Chrome active={active}>
      <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 md:px-10 md:py-16">
        <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-accent-text)]">
          {productLabel}
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl [text-wrap:balance]">
          {title}
        </h1>
        <p className="mt-3 text-sm text-[var(--color-text-secondary)] [text-wrap:pretty]">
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
        <p className="mt-2 text-sm text-[var(--color-text-secondary)] [text-wrap:pretty]">
          See also: <IntLink href={otherDoc.href}>{otherDoc.title}</IntLink>
        </p>

        <nav
          aria-label="Table of contents"
          className="mt-8 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 shadow-xs"
        >
          <p className="text-sm font-semibold text-[var(--color-text-primary)]">Contents</p>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-[var(--color-text-secondary)]">
            {toc.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-[var(--color-accent-text)] underline underline-offset-2 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-xs"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed break-words text-[var(--color-text-secondary)] [text-wrap:pretty]">
          {children}
        </div>
      </article>
    </Chrome>
  );
}
