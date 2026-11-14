import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Leaf, Navigation, Video } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Apps",
  description:
    "Software from fenna.tech — practical tools for clinics, caregivers, and the people they support.",
  openGraph: {
    title: "Apps · fenna.tech",
    description:
      "Software from fenna.tech — practical tools for clinics, caregivers, and the people they support.",
    url: "https://fenna.tech/apps",
  },
};

const apps = [
  {
    slug: "upload",
    name: "Secure Upload Portal",
    shortName: "GMA Portal",
    description:
      "Collect a single file through a private, one-time link that drops it straight into your own cloud storage. Currently live as a General Movements Assessment Parent Upload Portal for the Developmental Disabilities Association.",
    status: "Available",
    href: "/apps/upload",
    docsHref: "/apps/upload/docs",
    docsLabel: "Documentation",
    icon: Video,
  },
  {
    slug: "navigate",
    name: "NavigateMyDay",
    shortName: "NavigateMyDay",
    description:
      "Your calendar stops and go-to places, ready for one-tap directions. The iOS app that turns a busy day into a clear next destination.",
    status: "Coming soon",
    href: "/apps/navigate/docs",
    docsHref: "/apps/navigate/privacy",
    docsLabel: "Privacy",
    icon: Navigation,
  },
];

export default function AppsHomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <SiteHeader active="apps" />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-14 md:px-10">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-moss uppercase">
            fenna.tech / apps
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-ink md:text-5xl">
            Software we&apos;ve grown
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Everything fenna.tech builds lives here. Pick an app to learn what
            it does — in plain language — or open the docs if you need the
            details.
          </p>
        </div>

        <div className="mt-12 grid gap-5">
          {apps.map((app) => {
            const Icon = app.icon;
            const isWip =
              app.status === "Work in Progress" || app.status === "Coming soon";
            return (
              <article
                key={app.slug}
                className="group rounded-[1.75rem] border border-forest/10 bg-card p-6 shadow-[0_18px_40px_-28px_rgba(31,61,43,0.45)] transition hover:-translate-y-0.5 hover:border-moss/30 md:p-8"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mist text-forest">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-xl font-semibold text-ink">
                          {app.name}
                        </h2>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium text-forest ${
                            isWip ? "bg-mist" : "bg-glow/80"
                          }`}
                        >
                          {app.status}
                        </span>
                      </div>
                      <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">
                        {app.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 md:shrink-0">
                    <Link
                      href={app.href}
                      className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm font-semibold text-cream transition hover:bg-ink"
                    >
                      Learn more
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    {app.docsHref ? (
                      <Link
                        href={app.docsHref}
                        className="inline-flex items-center rounded-full border border-forest/15 px-4 py-2.5 text-sm font-medium text-forest transition hover:bg-mist/60"
                      >
                        {app.docsLabel ?? "Documentation"}
                      </Link>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}

          <div className="rounded-[1.75rem] border border-dashed border-forest/20 bg-card/40 p-8 text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-mist text-moss">
              <Leaf className="h-4 w-4" />
            </div>
            <p className="font-medium text-forest">
              Want something built for your team?
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              More apps are on the way — and we build tailored versions of these
              tools for other organizations.{" "}
              <Link
                href="/apps/upload/docs/for-organizations"
                className="font-medium text-forest underline-offset-2 hover:underline"
              >
                See how it works
              </Link>
              .
            </p>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
