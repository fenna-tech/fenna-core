import type { Metadata } from "next";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Laptop,
  Monitor,
  Smartphone,
  Terminal,
} from "lucide-react";
import { KineoChrome } from "@/components/kineo-chrome";
import { KineoDownloadButton } from "@/components/kineo-download";
import { KINEO_DOWNLOADS, MAC_REQUIREMENT } from "@/lib/kineo-downloads";

export const metadata: Metadata = {
  title: "Download · kineō",
  description:
    "Download kineō for Mac, Windows or Linux, or join the iPhone public beta on TestFlight.",
  openGraph: {
    title: "Download kineō · fenna.tech",
    description: "Download kineō for Mac, Windows or Linux, or join the iPhone public beta.",
    url: "https://fenna.tech/apps/kineo/install",
    images: [{ url: "/kineo/og.png", width: 1200, height: 630 }],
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

export default function KineoInstallPage() {
  return (
    <KineoChrome active="install">
      <section
        aria-labelledby="kineo-download-heading"
        
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20 md:px-10">
          <div className="max-w-2xl space-y-2">
            <h1
              id="kineo-download-heading"
              className="font-[family-name:var(--font-display)] text-4xl font-medium tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl [text-wrap:balance]"
            >
              Download kineō
            </h1>
            <p className="text-base leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
              Use it on your computer and your phone. Your notes and invoices
              sync between them.
            </p>
          </div>

          <KineoDownloadButton />

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {platforms.map((p) => {
              const Icon = p.icon;
              return (
                <li
                  key={p.name}
                  className="flex flex-col gap-3 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-card)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] text-[var(--color-text-primary)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-medium text-[var(--color-text-primary)]">
                      {p.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">{p.note}</p>
                  </div>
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
        </div>
      </section>
    </KineoChrome>
  );
}
