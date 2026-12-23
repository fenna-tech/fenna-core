import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PILL =
  "inline-flex min-h-11 items-center justify-between gap-6 rounded-full border border-line bg-pill px-5 text-left text-[15px] font-medium transition-colors duration-150 hover:bg-pill-hover";

export const TEXT_LINK = "text-ink underline underline-offset-4 decoration-1 hover:decoration-2";

/** The one button style. Internal paths use the router, everything else is a plain link. */
export function Pill({
  href,
  children,
  icon: Icon = ArrowRight,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  icon?: typeof ArrowRight;
  "aria-label"?: string;
}) {
  const content = (
    <>
      {children}
      <Icon className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className={PILL} {...rest}>
      {content}
    </Link>
  ) : (
    <a href={href} className={PILL} {...rest}>
      {content}
    </a>
  );
}

export function Circle({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-pill text-xs tabular-nums"
    >
      {children}
    </span>
  );
}

/** Breaks where the design does on wide screens. Small ones wrap freely, unless `always` is set. */
export function Lines({ lines, always = false }: { lines: string[]; always?: boolean }) {
  return lines.map((line, i) => (
    <span key={line} className={always ? "block" : "lg:block"}>
      {i > 0 && " "}
      {line}
    </span>
  ));
}

const HERO = "font-display text-hero font-normal text-balance";

/** Text-only hero: the headline stands on the hairline, level with the top of the nav. */
export function PageTitle({ lines, children }: { lines: string[]; children: React.ReactNode }) {
  return (
    <>
      <div className="flex flex-col justify-end pt-18 pb-12 lg:min-h-fold lg:pt-20 lg:pb-16">
        <h1 className={HERO}>
          <Lines lines={lines} always />
        </h1>
      </div>
      <div className="grid gap-8 border-t border-line pt-6 lg:grid-cols-9 lg:gap-0">{children}</div>
    </>
  );
}

/** Product hero: imagery first, then the headline, the action and a short summary. */
export function ProductHero({
  art,
  eyebrow,
  lines,
  action,
  note,
  children,
}: {
  art: React.ReactNode;
  eyebrow: string;
  lines: string[];
  action: React.ReactNode;
  note: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="pt-2 lg:pt-4">
      {art}
      <p className="mt-8 text-ink-soft">{eyebrow}</p>
      <h1 className={`mt-3 ${HERO}`}>
        <Lines lines={lines} />
      </h1>
      <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-9 lg:gap-0">
        <div className="border-t border-line pt-6 lg:col-span-3 lg:pr-6">
          {action}
          <div className="mt-4 text-sm leading-normal text-ink-soft">{note}</div>
        </div>
        <p className="bg-panel p-6 lg:col-span-6">{children}</p>
      </div>
    </section>
  );
}

export function SectionTitle({
  id,
  lines,
  plain = false,
}: {
  id?: string;
  lines: string[];
  /** Product names use the sans face: the display face draws the ō in "kineō" with a loose macron. */
  plain?: boolean;
}) {
  return (
    <h2
      id={id}
      className={`mb-8 text-section font-normal text-balance lg:mb-12 ${plain ? "font-sans" : "font-display"}`}
    >
      <Lines lines={lines} />
    </h2>
  );
}

/** Heading, hairline, then an optional action on the left and content on the right. */
export function Section({
  id,
  lines,
  plain,
  action,
  children,
}: {
  id: string;
  lines: string[];
  plain?: boolean;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-30 lg:mt-50">
      <SectionTitle id={id} lines={lines} plain={plain} />
      <div className="border-t border-line lg:grid lg:grid-cols-9">
        {action && <div className="pt-6 lg:col-span-3">{action}</div>}
        <div className="lg:col-span-6 lg:col-start-4">{children}</div>
      </div>
    </section>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="max-w-[68ch] space-y-5 pt-6 text-ink-soft">{children}</div>;
}

export type ListItem = { term: string; body: React.ReactNode; action?: React.ReactNode };

/** Rows with hairlines between them. `numbered` is for steps that happen in order. */
export function RuledList({ items, numbered = false }: { items: ListItem[]; numbered?: boolean }) {
  const List = numbered ? "ol" : "ul";
  return (
    <List>
      {items.map((item, i) => (
        <li key={item.term} className="flex gap-5 border-b border-line py-5">
          {numbered && <Circle>{i + 1}</Circle>}
          <div>
            <h3>{item.term}</h3>
            <div className="mt-1 max-w-[62ch] text-ink-soft">{item.body}</div>
            {item.action && <div className="mt-3">{item.action}</div>}
          </div>
        </li>
      ))}
    </List>
  );
}
