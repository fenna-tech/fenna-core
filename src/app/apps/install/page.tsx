import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Laptop,
  Monitor,
  Smartphone,
  Terminal,
  UploadCloud,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { NavigateIcon } from "@/components/navigate-logo";
import { KineoIcon } from "@/components/kineo-logo";
import { KineoDownloadButton } from "@/components/kineo-download";
import { TestFlightQrToggle } from "@/components/testflight-qr-toggle";
import { getQrSvgData } from "@/lib/qr-svg";
import { installableApps } from "@/lib/installable-apps";
import { NAVIGATE_TESTFLIGHT_URL } from "@/lib/navigate-testflight";
import { KINEO_DOWNLOADS, MAC_REQUIREMENT } from "@/lib/kineo-downloads";

export const metadata: Metadata = {
  title: "Install hub",
  description:
    "Download fenna.tech applications or join public betas, including kineō and NavigateMyDay.",
  openGraph: {
    title: "Install hub · fenna.tech",
    description:
      "Download fenna.tech applications or join public betas, including kineō and NavigateMyDay.",
    url: "https://fenna.tech/apps/install",
  },
};

const platforms = [
  {
    icon: Laptop,
    name: "Mac",
    note: MAC_REQUIREMENT,
    href: KINEO_DOWNLOADS.mac,
    action: "Download",
  },
  {
    icon: Monitor,
    name: "Windows",
    note: "Installer for 64-bit Windows.",
    href: KINEO_DOWNLOADS.windows,
    action: "Download",
  },
  {
    icon: Terminal,
    name: "Linux",
    note: "AppImage for 64-bit Linux.",
    href: KINEO_DOWNLOADS.linux,
    action: "Download",
  },
  {
    icon: Smartphone,
    name: "iPhone",
    note: "Public beta through TestFlight.",
    href: KINEO_DOWNLOADS.iphone,
    action: "Join the public beta",
  },
  { icon: Smartphone, name: "Android", note: "From Google Play." },
];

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
          <p className="mb-2 text-xs font-medium text-[var(--color-accent-text)]">
            fenna.tech / install hub
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-5xl [text-wrap:balance]">
            Downloads and betas
          </h1>
          <p className="mt-3 text-base leading-[1.6] text-[var(--color-text-secondary)] sm:text-lg [text-wrap:pretty]">
            Download fenna.tech apps or join a public beta. The web portals run in
            your browser, so there’s nothing to install for those.
          </p>
        </div>

        {/* Fluid Install Cards Stack (Survives 320px width & 200% zoom without clipping) */}
        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-6 py-10 sm:py-14">
          <ul className="w-full space-y-6">
            {installableApps.map((app) => (
              <li key={app.slug} className="w-full">
                <article className="brand-navigate surface-card card-outer-lg flex w-full min-h-[16rem] flex-col justify-between rounded-[28px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-border)] sm:p-7">
                  <div className="space-y-5">
                    {/* Status header with redundant visual cue + platform tag */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-warning-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--color-warning-text)]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--color-warning-text)]"
                          aria-hidden="true"
                        />
                        {app.badge === "Beta" ? "Public beta · TestFlight" : app.badge}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
                        {app.platform}
                      </span>
                    </div>

                    {/* Main App Identity & Unclipped Description */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                      <NavigateIcon size={84} className="shrink-0 self-start" />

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

                  {/* Verb-First Action Bar + QR Toggle */}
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

                      <TestFlightQrToggle
                        url={NAVIGATE_TESTFLIGHT_URL}
                        qr={getQrSvgData(NAVIGATE_TESTFLIGHT_URL)}
                        appName={app.name}
                      />

                      <Link
                        href="/apps/navigate/docs"
                        className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 py-2 text-xs font-medium text-[var(--color-text-secondary)] underline-offset-4 hover:text-[var(--color-text-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] sm:text-sm"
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

          {/* kineō: OS-detected button, then every platform */}
          <article
            id="kineo"
            aria-labelledby="kineo-download-heading"
            className="surface-card card-outer-lg w-full scroll-mt-24 rounded-[28px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-7"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
              <KineoIcon size={84} className="shrink-0 self-start" />
              <div className="min-w-0 flex-1 space-y-2">
                <h2
                  id="kineo-download-heading"
                  className="text-xl font-semibold text-[var(--color-text-primary)] sm:text-2xl"
                >
                  Download kineō
                </h2>
                <p className="text-sm leading-[1.6] text-[var(--color-text-secondary)] sm:text-base [text-wrap:pretty]">
                  Simple notes and invoicing for physiotherapists. Use it on your
                  computer and your phone. Your notes and invoices sync between
                  them.
                </p>
              </div>
            </div>

            <KineoDownloadButton />

            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {platforms.map((p) => {
                const Icon = p.icon;
                return (
                  <li
                    key={p.name}
                    className="flex flex-col gap-3 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/50 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 shrink-0 text-[var(--color-text-primary)]" aria-hidden="true" />
                      <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                        {p.name}
                      </h3>
                    </div>
                    <p className="text-sm text-[var(--color-text-secondary)]">{p.note}</p>
                    {p.href ? (
                      <a
                        href={p.href}
                        aria-label={`${p.action} for ${p.name}`}
                        className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition-[background-color,border-color,transform] duration-150 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
                      >
                        {p.action}
                        {p.name === "iPhone" ? (
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                        )}
                      </a>
                    ) : (
                      <span className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--color-warning-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--color-warning-text)]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--color-warning-text)]"
                          aria-hidden="true"
                        />
                        Coming soon
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--color-separator)] pt-4">
              <Link
                href="/apps/kineo"
                className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 py-2 text-xs font-medium text-[var(--color-text-secondary)] underline-offset-4 hover:text-[var(--color-text-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] sm:text-sm"
              >
                About kineō
              </Link>
              <Link
                href="/apps/kineo/privacy"
                className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 py-2 text-xs font-medium text-[var(--color-text-secondary)] underline-offset-4 hover:text-[var(--color-text-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] sm:text-sm"
              >
                Privacy policy
              </Link>
            </div>
          </article>

          {/* Subtle Secondary Card: Secure Upload Portal (Browser-based, no install) */}
          <article className="w-full rounded-3xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/75 p-6 shadow-[var(--shadow-card)] sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]">
                  <UploadCloud className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
                      Secure Upload Portal
                    </h2>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-accent-text)]">
                      Private · No public use
                    </span>
                  </div>
                  <p className="text-sm leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
                    Families and clinics open the Secure Upload Portal in any
                    desktop or mobile browser from a private, single-use link.
                    There’s no app to download and no account to set up.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--color-separator)] pt-4">
              <Link
                href="/apps/upload"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-text-primary)] transition hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] sm:text-sm"
              >
                Explore Upload Portal
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href="/apps/upload/privacy"
                className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-xs font-medium text-[var(--color-text-secondary)] underline-offset-4 hover:text-[var(--color-text-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] sm:text-sm"
              >
                Privacy Policy
              </Link>
            </div>
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
