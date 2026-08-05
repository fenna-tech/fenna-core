"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const EASE_OUT_SOFT = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.55, ease: EASE_OUT_SOFT },
  }),
};

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <BackgroundLeaves />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-[0.7rem] bg-forest text-cream shadow-sm transition group-hover:scale-105">
            <LogoMark className="h-[62%] w-[62%]" />
          </span>
          <span className="text-sm font-semibold tracking-[0.18em] uppercase text-forest">
            fenna.tech
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <a
            href="https://apps.fenna.tech"
            className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 bg-card/50 px-4 py-2 text-sm font-medium text-forest backdrop-blur transition hover:border-forest/30 hover:bg-card/80"
          >
            Open apps
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <ThemeToggle />
        </div>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pb-24 pt-10 md:px-10 md:pt-6">
        <motion.div
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.p
            custom={0}
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-moss/25 bg-mist/70 px-3 py-1 text-xs font-medium tracking-wide text-forest uppercase"
          >
            <Sparkles className="h-3.5 w-3.5 text-moss" />
            Software with a gentle footprint
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            className="font-[family-name:var(--font-display)] text-5xl leading-[1.05] font-medium tracking-tight text-ink sm:text-6xl md:text-7xl"
          >
            Quiet tools for
            <span className="block text-moss">real-world care.</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl"
          >
            fenna.tech builds calm, practical applications for clinics,
            caregivers, and the people they support — starting with tools that
            make everyday work feel simpler.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="https://apps.fenna.tech"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream shadow-[0_12px_30px_-12px_rgba(31,61,43,0.55)] transition hover:bg-ink"
            >
              Explore our apps
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://apps.fenna.tech/dda"
              className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium text-ink-soft transition hover:text-forest"
            >
              Learn about DDAGMA
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6, ease: EASE_OUT_SOFT }}
          className="mt-20 grid gap-4 md:grid-cols-3"
        >
          {[
            {
              title: "Human first",
              body: "Interfaces written for busy people — not for developers. Clear words. Fewer clicks.",
            },
            {
              title: "Secure by design",
              body: "Clinic data stays where it belongs. Temporary links, signed sessions, and careful defaults.",
            },
            {
              title: "Grown with care",
              body: "We ship small, useful products and keep improving them with the people who use them.",
            },
          ].map((card) => (
            <article
              key={card.title}
              className="rounded-3xl border border-forest/10 bg-card/55 p-6 shadow-[0_1px_0_rgba(31,61,43,0.04)] backdrop-blur-sm"
            >
              <h2 className="font-[family-name:var(--font-display)] text-xl text-forest">
                {card.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {card.body}
              </p>
            </article>
          ))}
        </motion.div>
      </section>

      <footer className="relative z-10 border-t border-forest/10 bg-cream/80 px-6 py-8 md:px-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} fenna.tech</p>
          <p className="max-w-md sm:text-right">
            Built with intention — soft on the eyes, strong where it matters.
          </p>
        </div>
      </footer>
    </main>
  );
}

function BackgroundLeaves() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-32 -right-20 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle_at_center,var(--bloom-leaf),transparent_68%)] blur-2xl" />
      <div className="absolute top-1/3 -left-24 h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle_at_center,var(--bloom-moss),transparent_70%)] blur-2xl" />
      <div className="absolute right-[12%] bottom-[-4rem] h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(circle_at_center,var(--bloom-mist),transparent_70%)]" />

      <svg
        className="absolute top-24 right-[8%] h-40 w-40 text-leaf/40 md:h-52 md:w-52"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M100 20C70 55 45 90 45 120c0 35 25 55 55 55s55-20 55-55c0-30-25-65-55-100Z"
          fill="currentColor"
          opacity="0.55"
        />
        <path
          d="M100 40c0 50 0 90 0 120"
          stroke="var(--forest)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.35"
        />
      </svg>

      <svg
        className="absolute bottom-28 left-[6%] h-28 w-28 rotate-[-25deg] text-moss/30 md:h-36 md:w-36"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M40 160C70 120 110 70 160 40c-10 55-25 95-55 120-25 20-50 20-65 0Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
