import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { installableApps } from "@/lib/installable-apps";

export const metadata: Metadata = {
  title: "Install",
  description:
    "Download fenna.tech apps, or join a public beta — including NavigateMyDay on TestFlight.",
  openGraph: {
    title: "Install",
    description: "Download fenna.tech apps, or join a public beta.",
    url: "https://fenna.tech/apps/install",
  },
};

export default function InstallPage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <SiteHeader active="install" />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-12 md:px-10 md:py-16">
        <div className="mx-auto max-w-lg text-center">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-moss uppercase">
            fenna.tech / apps
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-ink md:text-5xl">
            Install
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-soft md:text-lg">
            Apps you can download, or try as a beta.
          </p>
        </div>

        <ul className="flex flex-1 flex-wrap items-center justify-center gap-6 py-12 md:py-16">
          {installableApps.map((app) => (
            <li key={app.slug}>
              <a
                href={app.href}
                className="group flex aspect-square w-[18.5rem] flex-col items-center justify-center rounded-[1.75rem] border border-forest/10 bg-card px-7 py-8 text-center shadow-[0_18px_40px_-28px_rgba(31,61,43,0.45)] transition hover:-translate-y-0.5 hover:border-moss/30"
                rel={
                  app.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                target={app.href.startsWith("http") ? "_blank" : undefined}
              >
                <span className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-medium text-forest">
                  {app.badge}
                </span>

                <span className="mt-5 overflow-hidden rounded-[1.4rem] shadow-[0_10px_24px_-12px_rgba(31,61,43,0.5)]">
                  <Image
                    src={app.logo}
                    alt=""
                    width={88}
                    height={88}
                    className="block size-[5.5rem]"
                  />
                </span>

                <h2 className="mt-5 text-xl font-semibold text-ink">
                  {app.name}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">
                  {app.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-moss">
                  {app.platform}
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </main>

      <SiteFooter />
    </div>
  );
}
