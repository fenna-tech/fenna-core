import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { installableApps } from "@/lib/installable-apps";

export const metadata: Metadata = {
  title: "Install Hub",
  description:
    "Download fenna.tech applications or join public betas, including NavigateMyDay on Apple TestFlight.",
  openGraph: {
    title: "Install Hub · fenna.tech",
    description:
      "Download fenna.tech applications or join public betas, including NavigateMyDay on Apple TestFlight.",
    url: "https://fenna.tech/apps/install",
  },
};

export default function InstallPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-page)] text-[var(--color-text-primary)]">
      <SiteHeader active="install" />

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-12 md:px-10 md:py-16"
      >
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-accent-text)]">
            fenna.tech / install hub
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-5xl [text-wrap:balance]">
            Download &amp; Beta Hub
          </h1>
          <p className="mt-3 text-base leading-[1.6] text-[var(--color-text-secondary)] sm:text-lg [text-wrap:pretty]">
            Download fenna.tech mobile tools or join early public betas. Web-based
            clinical portals stream directly in your browser with no installation
            required.
          </p>
        </div>

        {/* Fluid Install Cards Grid (Survives 320px width & 200% zoom without clipping) */}
        <ul className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-6 py-10 sm:py-14">
          {installableApps.map((app) => (
            <li key={app.slug} className="w-full">
              <article className="surface-card card-outer-lg flex w-full min-h-[16rem] flex-col justify-between rounded-[28px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-[var(--shadow-card)] transition-[transform,border-color,box-shadow] duration-150 motion-safe:hover:-translate-y-0.5 hover:border-[var(--color-border)] sm:p-7">
                <div className="space-y-5">
                  {/* Status header with redundant visual cue + platform tag */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-warning-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--color-warning-text)]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--color-warning-text)]"
                        aria-hidden="true"
                      />
                      {app.badge === "Beta" ? "Public Beta · TestFlight" : app.badge}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
                      {app.platform}
                    </span>
                  </div>

                  {/* Main App Identity & Unclipped Description */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                    {/* App icon with better-ui 1px inset outline */}
                    <div className="relative shrink-0 self-start overflow-hidden rounded-[22px] shadow-sm outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10">
                      <Image
                        src={app.logo}
                        alt=""
                        width={84}
                        height={84}
                        className="block h-[5.25rem] w-[5.25rem] object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1 space-y-2">
                      <h2 className="text-xl font-semibold text-[var(--color-text-primary)] sm:text-2xl">
                        {app.name}
                      </h2>
                      {/* Full description without line-clamp truncation */}
                      <p className="text-sm leading-[1.6] text-[var(--color-text-secondary)] sm:text-base [text-wrap:pretty]">
                        {app.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Verb-First Action Bar */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-separator)] pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={app.href}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--color-accent-solid)] px-5 py-2.5 text-sm font-semibold text-[var(--color-text-on-accent)] transition hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96]"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Join iOS TestFlight Beta
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <Link
                      href="/apps/navigate/docs"
                      className="inline-flex min-h-11 items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-4 py-2.5 text-xs font-medium text-[var(--color-text-secondary)] transition hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] sm:text-sm"
                    >
                      Documentation &amp; privacy
                    </Link>
                  </div>

                  <span className="text-xs text-[var(--color-text-muted)]">
                    Free during public beta
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* Browser-based tools notice (Secure Upload Portal does not require installation) */}
        <div className="mx-auto mt-4 w-full max-w-2xl rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-5 text-sm text-[var(--color-text-secondary)]">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="font-medium text-[var(--color-text-primary)]">
                Looking for the Secure Upload Portal?
              </p>
              <p className="leading-relaxed [text-wrap:pretty]">
                Web applications like the Secure Upload Portal run entirely in
                standard desktop and mobile browsers. Parents and staff never need
                to install anything to transfer assessment files.
              </p>
              <div className="pt-1">
                <Link
                  href="/apps/upload"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--color-accent-text)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                >
                  Explore Secure Upload Portal
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
