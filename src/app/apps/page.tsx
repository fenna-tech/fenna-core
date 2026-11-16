import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, UploadCloud, Check } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { KineoIcon } from "@/components/kineo-logo";
import { NavigateIcon } from "@/components/navigate-logo";

export const metadata: Metadata = {
  title: "Software Suite & Catalog",
  description:
    "Explore quiet, focused applications from fenna.tech — purpose-built for clinics, caregivers, field staff, and independent practitioners.",
  openGraph: {
    title: "Software Suite & Catalog · fenna.tech",
    description:
      "Explore quiet, focused applications from fenna.tech — purpose-built for clinics, caregivers, field staff, and independent practitioners.",
    url: "https://fenna.tech/apps",
  },
};

const apps = [
  {
    slug: "upload",
    name: "Secure Upload Portal",
    subtitle: "DDA GMA Production Deployment",
    description:
      "Collect sensitive clinical recordings and intake documents through private, single-use links that stream files directly into your organization's own OneDrive or Azure storage—renamed automatically and ready for review.",
    statusBadge: "Available in production",
    isBeta: false,
    primaryAction: {
      label: "Explore Upload Portal",
      href: "/apps/upload",
    },
    secondaryAction: {
      label: "Privacy & Terms",
      href: "/apps/upload/privacy",
    },
    highlights: [
      "Currently live at the Developmental Disabilities Association (GMA Portal)",
      "Zero parent accounts, app installations, or third-party file vaults required",
      "Chunked cloud streaming straight into clinic-controlled Microsoft 365 storage",
    ],
    caption: "Web application · No install",
    icon: UploadCloud,
  },
  {
    slug: "navigate",
    name: "NavigateMyDay",
    subtitle: "Calendar Routing for Mobile Staff",
    description:
      "Your day's appointments and clinic locations, organized for one-tap turn-by-turn directions. Connect Apple Calendar or Google Calendar, manage shared place groups for your care team, and navigate without copying addresses.",
    statusBadge: "iOS Public Beta",
    isBeta: true,
    primaryAction: {
      label: "Explore NavigateMyDay",
      href: "/apps/navigate",
    },
    secondaryAction: {
      label: "Join iOS TestFlight Beta",
      href: "/apps/navigate/install",
      isExternal: true,
    },
    guideAction: {
      label: "Read NavigateMyDay guide",
      href: "/apps/navigate/docs",
    },
    highlights: [
      "Instant turn-by-turn routing with Apple Maps and Google Maps handoff",
      "Delta-synced place groups with role-based member permissions",
      "Strict data privacy: no background tracking or persistent location surveillance",
    ],
    caption: "iPhone · iOS 17+",
    icon: null,
  },
  {
    slug: "kineo",
    name: "kineō",
    subtitle: "Notes & Invoicing for Solo Physiotherapists",
    description:
      "Simple notes and invoicing for physiotherapists in British Columbia who run their own practice. Write visit notes by typing or dictating, invoice from your own price list, and keep working offline. Everything syncs between your devices.",
    statusBadge: "Beta · Not in app stores yet",
    isBeta: true,
    primaryAction: {
      label: "Explore kineō",
      href: "/apps/kineo",
    },
    secondaryAction: {
      label: "Join the beta",
      href: "mailto:support@fenna.tech?subject=Kine%C5%8D%20beta",
      isExternal: true,
    },
    highlights: [
      "Visit notes by typing or dictating, with every visit keeping its own note and edit time",
      "Invoices built from your own price list, previewed exactly as your patient will see them",
      "Stored on your own devices first, so it works offline and syncs when you're back online",
    ],
    caption: "Mac · Windows · iPhone · Android · Coming soon",
    icon: null,
  },
];

export default function AppsCatalogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-page)] text-[var(--color-text-primary)]">
      <SiteHeader active="apps" />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-6 py-12 md:px-10 md:py-16">
        {/* Catalog Header */}
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
            fenna.tech / software catalog
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-5xl [text-wrap:balance]">
            Three focused products. Zero bloat.
          </h1>
          <p className="mt-4 text-base leading-[1.6] text-[var(--color-text-secondary)] sm:text-lg [text-wrap:pretty]">
            Everything fenna.tech builds solves a high-friction clinical or care workflow
            end to end—with plain-language documentation and transparent custody terms
            right on the surface.
          </p>
        </div>

        {/* Product Cards Stack */}
        <div className="mt-10 space-y-6 md:mt-12">
          {apps.map((app) => {
            const Icon = app.icon;
            return (
              <article
                key={app.slug}
                className="surface-card card-outer-lg flex flex-col justify-between rounded-[28px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-[var(--shadow-card)] transition-[transform,border-color,box-shadow] duration-150 motion-safe:hover:-translate-y-0.5 hover:border-[var(--color-border)] md:p-8"
              >
                <div className="space-y-6">
                  {/* Top Bar: Icon + Title + Status Badge */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      {app.slug === "navigate" ? (
                        <NavigateIcon size={48} className="shrink-0" />
                      ) : app.slug === "kineo" ? (
                        <KineoIcon size={48} className="shrink-0" />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] text-[var(--color-text-primary)]">
                          {Icon && <Icon className="h-6 w-6" aria-hidden="true" />}
                        </div>
                      )}
                      <div className="space-y-0.5">
                        <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--color-text-primary)] md:text-3xl">
                          {app.name}
                        </h2>
                        <p className="text-xs font-medium tracking-[0.02em] text-[var(--color-text-muted)]">
                          {app.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Redundant Status Cue (Dot + Text) */}
                    <div className="self-start sm:self-auto">
                      {app.isBeta ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-warning-subtle)] px-3 py-1 text-xs font-semibold text-[var(--color-warning-text)]">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[var(--color-warning-text)]"
                            aria-hidden="true"
                          />
                          {app.statusBadge}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-subtle)] px-3 py-1 text-xs font-semibold text-[var(--color-accent-text)]">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-text)]"
                            aria-hidden="true"
                          />
                          {app.statusBadge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="max-w-3xl text-sm leading-[1.6] text-[var(--color-text-secondary)] sm:text-base [text-wrap:pretty]">
                    {app.description}
                  </p>

                  {/* Highlights checklist */}
                  <ul className="space-y-2 border-t border-[var(--color-separator)] pt-4 text-xs sm:text-sm text-[var(--color-text-secondary)]">
                    {app.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
                          <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Verb-First, Destination-Specific Action Row (Fixes v1 duplicate "Learn more"!) */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-separator)] pt-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      href={app.primaryAction.href}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-cta-primary-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--color-cta-primary-text)] transition-[background-color,transform] duration-150 hover:bg-[var(--color-cta-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96]"
                    >
                      {app.primaryAction.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    {app.secondaryAction.isExternal ? (
                      <a
                        href={app.secondaryAction.href}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition hover:bg-[var(--color-bg-subtle)] hover:border-[var(--color-border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
                        {...(app.secondaryAction.href.startsWith("mailto:")
                          ? {}
                          : { rel: "noopener noreferrer", target: "_blank" })}
                      >
                        {app.secondaryAction.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={app.secondaryAction.href}
                        className="inline-flex min-h-11 items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition hover:bg-[var(--color-bg-subtle)] hover:border-[var(--color-border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
                      >
                        {app.secondaryAction.label}
                      </Link>
                    )}

                    {"guideAction" in app && app.guideAction && (
                      <Link
                        href={app.guideAction.href}
                        className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-sm font-medium text-[var(--color-text-secondary)] underline-offset-4 hover:text-[var(--color-text-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                      >
                        {app.guideAction.label}
                      </Link>
                    )}
                  </div>

                  <span className="text-xs text-[var(--color-text-muted)]">
                    {app.caption}
                  </span>
                </div>
              </article>
            );
          })}

          {/* Neutral Obsidian Organization Spotlight Card */}
          <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-spotlight)] p-6 text-[var(--color-text-on-spotlight)] shadow-[var(--shadow-raised)] sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--stone-300)]">
                  Tailored deployments
                </span>
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium sm:text-3xl [text-wrap:balance]">
                  Need a tailored portal or routing workflow for your organization?
                </h2>
                <p className="text-sm leading-[1.6] text-[var(--stone-200)] sm:text-base [text-wrap:pretty]">
                  We adapt our proven clinical intake and mobile routing engines to your storage
                  infrastructure, branding, naming conventions, and staff authentication requirements.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="mailto:support@fenna.tech"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--stone-50)] px-5 py-3 text-sm font-semibold text-[var(--stone-950)] transition-[background-color,transform] duration-150 hover:bg-[var(--stone-200)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96]"
                >
                  Email support@fenna.tech
                </a>
                <Link
                  href="/apps/upload"
                  className="inline-flex min-h-11 items-center rounded-full border border-[var(--stone-700)] bg-[var(--stone-900)] px-4 py-2.5 text-sm font-medium text-[var(--stone-200)] transition-[background-color,color,transform] duration-150 hover:bg-[var(--stone-800)] hover:text-[var(--stone-50)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
                >
                  Explore Upload Portal
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
