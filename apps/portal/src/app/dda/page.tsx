import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Cloud,
  Link2,
  ShieldCheck,
  Smartphone,
  Upload,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "DDAGMA Upload Portal",
  description:
    "A plain-language guide to the DDAGMA video upload portal — how clinics send secure links and how parents upload assessment videos.",
};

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
    <div className="flex min-h-screen flex-col">
      <SiteHeader active="dda" />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-forest/10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(127,176,138,0.28),transparent_45%),radial-gradient(circle_at_10%_80%,rgba(220,232,223,0.9),transparent_40%)]"
          />
          <div className="relative mx-auto grid w-full max-w-5xl gap-10 px-6 py-16 md:grid-cols-[1.2fr_0.8fr] md:px-10 md:py-20">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-moss uppercase">
                Developmental Disabilities Association
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-4xl leading-[1.08] text-ink md:text-5xl">
                Send assessment videos
                <span className="block text-moss">without the hassle.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
                DDAGMA is a secure web portal that helps clinic staff collect
                General Movements Assessment (GMA) videos from parents. Parents
                get a temporary link. Clinics get the file in OneDrive — named
                correctly and ready to review.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/dda/docs"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition hover:bg-ink"
                >
                  Read the guide
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/dda/docs/for-clinic-staff"
                  className="inline-flex items-center rounded-full border border-forest/15 bg-white/60 px-5 py-3 text-sm font-medium text-forest transition hover:bg-white"
                >
                  For clinic staff
                </Link>
              </div>
            </div>

            <aside className="rounded-[1.75rem] border border-forest/10 bg-card/90 p-6 shadow-[0_24px_50px_-30px_rgba(31,61,43,0.5)] backdrop-blur">
              <p className="text-sm font-semibold text-forest">In one sentence</p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                Clinic staff create a private, single-use upload link for a
                parent. The parent sends one video. The clinic finds it in
                OneDrive and gets an email when it arrives.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  { icon: ShieldCheck, label: "One-time secure links" },
                  { icon: Cloud, label: "Files land in clinic OneDrive" },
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
            How it works
          </h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Four simple steps. No jargon required.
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
                  <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="border-y border-forest/10 bg-white/50">
          <div className="mx-auto grid w-full max-w-5xl gap-8 px-6 py-14 md:grid-cols-2 md:px-10">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
                Who is this for?
              </h2>
              <div className="mt-6 space-y-4">
                <AudienceCard
                  title="Clinic administrators"
                  body="Generate links, connect OneDrive, manage settings, and stay notified when videos arrive."
                  href="/dda/docs/for-clinic-staff"
                />
                <AudienceCard
                  title="Parents & caregivers"
                  body="Open a link, pick a video, upload. That’s the whole job — designed for phones first."
                  href="/dda/docs/for-parents"
                />
                <AudienceCard
                  title="Technical maintainers"
                  body="Architecture, APIs, environment variables, and troubleshooting live in the docs too."
                  href="/dda/docs/technical/overview"
                />
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-forest p-8 text-cream">
              <h2 className="font-[family-name:var(--font-display)] text-2xl">
                Why clinics like it
              </h2>
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-cream/90">
                <li>
                  <strong className="text-cream">No parent accounts.</strong>{" "}
                  Temporary links mean parents never need Microsoft logins or
                  clinic passwords.
                </li>
                <li>
                  <strong className="text-cream">Files stay with you.</strong>{" "}
                  Videos go straight into the clinic’s connected OneDrive — not
                  a mystery third-party vault.
                </li>
                <li>
                  <strong className="text-cream">Names stay tidy.</strong> Each
                  file is named with the child’s name, recording date, and age
                  in weeks automatically.
                </li>
                <li>
                  <strong className="text-cream">Single use.</strong> After a
                  successful upload, the link stops working. No accidental
                  re-uploads.
                </li>
              </ul>
              <Link
                href="/dda/docs"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-semibold text-forest transition hover:bg-glow"
              >
                Open documentation
                <ArrowRight className="h-4 w-4" />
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
