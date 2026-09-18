import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { SiteFooter } from "@/components/site-footer";
import { ThemeToggle } from "@/components/theme-toggle";

const nav = [
  { href: "/secure-upload-portal/dda", label: "DDA portal home", exact: true },
  {
    heading: "Admin workflows",
    items: [
      { href: "/secure-upload-portal/dda/login-and-setup", label: "Login and setup" },
      { href: "/secure-upload-portal/dda/generate-a-link", label: "Generate a link" },
      { href: "/secure-upload-portal/dda/change-settings", label: "Change settings" },
      { href: "/secure-upload-portal/dda/after-an-upload", label: "After an upload" },
      { href: "/secure-upload-portal/dda/for-parents", label: "For parents" },
    ],
  },
  {
    heading: "Technical",
    items: [
      { href: "/secure-upload-portal/dda/technical", label: "Overview" },
      {
        href: "/secure-upload-portal/dda/technical/entra-id-setup",
        label: "Entra ID setup",
      },
      {
        href: "/secure-upload-portal/dda/technical/cloudways-deploy",
        label: "Cloudways deploy",
      },
      { href: "/secure-upload-portal/dda/technical/architecture", label: "Architecture" },
      { href: "/secure-upload-portal/dda/technical/api-reference", label: "API reference" },
      { href: "/secure-upload-portal/dda/technical/configuration", label: "Configuration" },
      {
        href: "/secure-upload-portal/dda/technical/environment-variables",
        label: "Environment variables",
      },
      {
        href: "/secure-upload-portal/dda/technical/troubleshooting",
        label: "Troubleshooting",
      },
    ],
  },
] as const;

function isActive(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DdaDocsChrome({
  pathname,
  children,
}: {
  pathname: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="border-b border-forest/10 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5 font-semibold text-forest">
            <LogoMark className="h-5 w-5 shrink-0 text-moss" />
            <span>
              GMA Upload Portal
              <span className="ml-1.5 font-normal opacity-55">DDA</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://upload.develop.bc.ca/setup"
              className="hidden text-sm text-ink-soft transition hover:text-forest sm:inline"
            >
              Open console
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[240px_1fr]">
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <nav aria-label="DDA documentation" className="space-y-6 text-sm">
            {nav.map((block) => {
              if ("href" in block) {
                const active = isActive(pathname, block.href, block.exact);
                return (
                  <Link
                    key={block.href}
                    href={block.href}
                    className={`block rounded-lg px-2.5 py-1.5 font-medium transition ${
                      active
                        ? "bg-mist text-forest"
                        : "text-ink-soft hover:bg-mist/60 hover:text-forest"
                    }`}
                  >
                    {block.label}
                  </Link>
                );
              }
              return (
                <div key={block.heading}>
                  <p className="mb-2 px-2.5 text-[11px] font-semibold tracking-[0.16em] text-moss uppercase">
                    {block.heading}
                  </p>
                  <ul className="space-y-0.5">
                    {block.items.map((item) => {
                      const active = isActive(pathname, item.href);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={`block rounded-lg px-2.5 py-1.5 transition ${
                              active
                                ? "bg-mist font-medium text-forest"
                                : "text-ink-soft hover:bg-mist/60 hover:text-forest"
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </nav>
        </aside>

        <main className="min-w-0 pb-16">{children}</main>
      </div>
      <SiteFooter />
    </div>
  );
}

export function DdaDocArticle({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <article className="max-w-3xl">
      <h1 className="font-[family-name:var(--font-display)] text-3xl leading-tight text-ink md:text-4xl">
        {title}
      </h1>
      {lead ? (
        <p className="mt-3 text-base leading-relaxed text-ink-soft md:text-lg">{lead}</p>
      ) : null}
      <div className="dda-prose mt-8 space-y-5 text-[15px] leading-relaxed text-ink-soft">
        {children}
      </div>
    </article>
  );
}

export function GuideImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="my-4 w-full rounded-2xl border border-forest/10 bg-card shadow-sm"
    />
  );
}
