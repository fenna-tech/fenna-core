import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Building2,
  Cloud,
  FileCheck,
  Link2,
  ShieldCheck,
  Smartphone,
  Tags,
  Upload,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Secure Upload Portal",
  description:
    "A secure upload portal that collects a single file through a private, one-time link and drops it straight into your own cloud storage. Currently live as a General Movements Assessment Parent Upload Portal for the Developmental Disabilities Association.",
};

const capabilities = [
  {
    icon: ShieldCheck,
    title: "One-time private links",
    body: "Each link is tied to a single person and stops working after a successful upload. No accounts for the person sending the file.",
  },
  {
    icon: Cloud,
    title: "Files land in your storage",
    body: "Uploads go straight into a cloud account you own and control — OneDrive today, other providers on request.",
  },
  {
    icon: Tags,
    title: "Named automatically",
    body: "Files are named from the details you collect, so they arrive sorted, searchable, and consistent.",
  },
  {
    icon: Bell,
    title: "Built-in notifications",
    body: "Your team gets an email with a direct link the moment a new file arrives.",
  },
];

const steps = [
  {
    icon: Link2,
    title: "The clinic sends a private link",
    body: "Staff pick the child’s name and create a one-time link. They send it to the parent the same way they already communicate — text, email, or in person.",
  },
  {
    icon: Smartphone,
    title: "The parent opens it on their phone",
    body: "No app install. No account to create. The link opens a simple page asking for the video and the date it was recorded.",
  },
  {
    icon: Upload,
    title: "They upload one video",
    body: "The parent chooses the recording, uploads it, and sees progress on screen. When it finishes, they’re done.",
  },
  {
    icon: Bell,
    title: "The clinic gets notified",
    body: "Staff receive an email with the child’s name and a direct link to the file in the clinic’s OneDrive folder.",
  },
];

export default function DdaLandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <SiteHeader />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-forest/10">
          <div
            aria-hidden
            className="hero-glow pointer-events-none absolute inset-0"
          />
          <div className="relative mx-auto grid w-full max-w-5xl gap-10 px-6 py-16 md:grid-cols-[1.2fr_0.8fr] md:px-10 md:py-20">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-moss uppercase">
                Secure upload portal
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-4xl leading-[1.08] text-ink md:text-5xl">
                Collect sensitive files
                <span className="block text-moss">without the hassle.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
                A focused web portal that collects a single file through a
                private, one-time link — no accounts, no huge email
                attachments — and drops it straight into cloud storage you own.
                It’s currently live as a{" "}
                <strong>General Movements Assessment Parent Upload Portal</strong>{" "}
                for the Developmental Disabilities Association.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/secure-upload-portal/docs"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink"
                >
                  Read the guide
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/secure-upload-portal/docs/for-organizations"
                  className="inline-flex items-center rounded-full border border-forest/15 bg-card/60 px-5 py-3 text-sm font-medium text-forest transition hover:bg-card"
                >
                  Build one for your team
                </Link>
              </div>
            </div>

            <aside className="rounded-[1.75rem] border border-forest/10 bg-card/90 p-6 shadow-[0_24px_50px_-30px_rgba(31,61,43,0.5)] backdrop-blur">
              <p className="text-sm font-semibold text-forest">In one sentence</p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                Your team creates a private, single-use upload link. Someone
                outside your organization sends one file. It lands in your own
                cloud storage, and your team gets an email when it arrives.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  { icon: ShieldCheck, label: "One-time secure links" },
                  { icon: Cloud, label: "Files land in your own storage" },
                  { icon: Smartphone, label: "Works on phones & computers" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl bg-mist/70 px-3 py-2.5 text-sm text-forest"
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-6 py-16 md:px-10">
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-ink">
            What it does
          </h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            The same portal can collect signed forms, intake documents, photos,
            or recordings. These are the parts every deployment shares.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[1.5rem] border border-forest/10 bg-card p-6"
                >
                  <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-mist text-forest">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="border-y border-forest/10 bg-cream-deep/40">
          <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-10">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-moss uppercase">
              <FileCheck className="h-4 w-4" />
              In use today
            </div>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-ink">
              GMA Parent Upload Portal for the DDA
            </h2>
            <p className="mt-3 max-w-2xl text-ink-soft">
              Right now the portal is deployed as a{" "}
              <strong>General Movements Assessment Parent Upload Portal</strong>{" "}
              for clinic staff at the Developmental Disabilities Association.
              It collects GMA videos from parents through a temporary link; the
              clinic gets the video in OneDrive — named correctly and ready to
              review. Here’s that flow.
            </p>

            <ol className="mt-10 grid gap-4 md:grid-cols-2">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li
                    key={step.title}
                    className="rounded-[1.5rem] border border-forest/10 bg-card p-6"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest text-xs font-bold text-cream">
                        {index + 1}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mist text-forest">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {step.body}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-6 py-16 md:px-10">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
                Who is this for?
              </h2>
              <div className="mt-6 space-y-4">
                <AudienceCard
                  title="Organization leaders"
                  body="See whether a private-link upload portal fits how your team collects files today."
                  href="/secure-upload-portal/docs/for-organizations"
                />
                <AudienceCard
                  title="Operations & program staff"
                  body="Learn the flow in plain language — create a link, someone uploads, the file lands in your storage."
                  href="/secure-upload-portal/docs/how-it-works"
                />
                <AudienceCard
                  title="Technical buyers"
                  body="Architecture concepts, API patterns, Azure, Redis, and what to plan for in a deployment."
                  href="/secure-upload-portal/docs/technical"
                />
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-forest p-8 text-cream">
              <h2 className="font-[family-name:var(--font-display)] text-2xl">
                Why teams like it
              </h2>
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-cream/90">
                <li>
                  <strong className="text-cream">No sender accounts.</strong>{" "}
                  Temporary links mean the people uploading never need logins or
                  passwords.
                </li>
                <li>
                  <strong className="text-cream">Files stay with you.</strong>{" "}
                  Uploads go straight into your own connected cloud storage — not
                  a mystery third-party vault.
                </li>
                <li>
                  <strong className="text-cream">Names stay tidy.</strong> Each
                  file is named from the details you collect, automatically.
                </li>
                <li>
                  <strong className="text-cream">Single use.</strong> After a
                  successful upload, the link stops working. No accidental
                  re-uploads.
                </li>
              </ul>
              <Link
                href="/secure-upload-portal/docs"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-semibold text-forest transition hover:bg-glow"
              >
                Open documentation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-forest/10 bg-cream-deep/40">
          <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-10">
            <div className="rounded-[1.75rem] border border-forest/10 bg-card p-8 md:p-10">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-mist text-forest">
                <Building2 className="h-5 w-5" />
              </span>
              <h2 className="mt-5 font-[family-name:var(--font-display)] text-2xl text-ink md:text-3xl">
                Want a portal like this for your organization?
              </h2>
              <p className="mt-3 max-w-2xl text-ink-soft">
                The DDA portal is one deployment of a reusable pattern. If your
                team collects files from people outside the organization —
                forms, documents, photos, recordings — fenna.tech can build a
                version tailored to your workflow, branding, and storage.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/secure-upload-portal/docs/for-organizations"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink"
                >
                  How it works for teams
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="mailto:support@fenna.tech"
                  className="inline-flex items-center rounded-full border border-forest/15 px-5 py-3 text-sm font-medium text-forest transition hover:bg-mist/60"
                >
                  Email support@fenna.tech
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-forest/10">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
            <div>
              <h2 className="text-sm font-semibold text-forest">
                Privacy &amp; terms
              </h2>
              <p className="mt-1 max-w-xl text-sm text-ink-soft">
                How we handle information and the rules for using this portal.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/secure-upload-portal/docs/privacy"
                className="inline-flex items-center rounded-full border border-forest/15 px-4 py-2 text-sm font-medium text-forest transition hover:bg-mist/60"
              >
                Privacy
              </Link>
              <Link
                href="/secure-upload-portal/docs/tos"
                className="inline-flex items-center rounded-full border border-forest/15 px-4 py-2 text-sm font-medium text-forest transition hover:bg-mist/60"
              >
                Terms of service
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function AudienceCard({
  title,
  body,
  href,
}: {
  title: string;
  body: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-2xl border border-forest/10 bg-card p-5 transition hover:border-moss/35 hover:shadow-sm"
    >
      <h3 className="font-semibold text-forest">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{body}</p>
    </Link>
  );
}
