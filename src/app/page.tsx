"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Shield,
  UploadCloud,
  RotateCcw,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { KineoIcon } from "@/components/kineo-logo";
import { NavigateIcon } from "@/components/navigate-logo";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col bg-[var(--color-bg-page)] text-[var(--color-text-primary)]">
        <SiteHeader active="home" />

        <main id="main-content" className="relative z-10 flex-1">
          {/* ==================================================================
              1. EDITORIAL HERO + LIVE INTERACTIVE PRODUCT WORKBENCH
              ================================================================== */}
          <section className="mx-auto max-w-6xl px-6 pt-12 pb-16 sm:pt-16 sm:pb-24 md:px-10 lg:pt-20 lg:pb-28">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Column: Mission, Headline, CTAs & Proof Strip (7 cols) */}
              <div className="space-y-6 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-3.5 py-1 text-xs font-medium tracking-[0.04em] text-[var(--color-text-secondary)] shadow-[var(--shadow-card)]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-text)]"
                    aria-hidden="true"
                  />
                  Clinical &amp; care operations software
                </div>

                <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl md:text-6xl [text-wrap:balance]">
                  Quiet software for real-world care.
                </h1>

                <p className="max-w-[58ch] text-base leading-[1.6] text-[var(--color-text-secondary)] sm:text-lg [text-wrap:pretty]">
                  fenna.tech builds focused tools for clinics, caregivers,
                  field staff, and independent practitioners—turning fragile
                  email attachments and scattered daily schedules into reliable
                  one-step routines.
                </p>

                {/* Primary Neutral Ink CTA + Secondary Bordered Control */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/apps"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-cta-primary-bg)] px-6 py-3 text-sm font-semibold text-[var(--color-cta-primary-text)] shadow-[var(--shadow-card)] transition-[background-color,transform] duration-150 hover:bg-[var(--color-cta-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
                  >
                    Explore products
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/apps/upload"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-[background-color,border-color,transform] duration-150 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
                  >
                    Inspect Upload Portal
                  </Link>
                </div>

                {/* Key Proof Strip */}
                <dl className="grid grid-cols-1 gap-5 border-t border-[var(--color-separator)] pt-6 min-[380px]:grid-cols-2 sm:grid-cols-3">
                  <div>
                    <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                      Live deployment
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[var(--color-text-primary)]">
                      DDA GMA Clinic Portal
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                      Data custody
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[var(--color-text-primary)]">
                      100% clinic-owned cloud
                    </dd>
                  </div>
                  <div className="min-[380px]:col-span-2 sm:col-span-1">
                    <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                      Sender friction
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold tabular-nums text-[var(--color-text-primary)]">
                      0 accounts required
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right Column: Interactive Live Product Workbench (5 cols) */}
              <div className="lg:col-span-5">
                <ProductWorkbench />
              </div>
            </div>
          </section>

          {/* ==================================================================
              2. PRODUCT SUITE (#products)
              ================================================================== */}
          <section
            id="products"
            className="scroll-mt-24 border-t border-[var(--color-separator)] bg-[var(--color-bg-subtle)]/50 px-6 py-16 sm:py-24 md:px-10"
          >
            <div className="mx-auto max-w-6xl space-y-10">
              {/* Section Header */}
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
                    Software suite
                  </p>
                  <h2 className="mt-1.5 font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.015em] text-[var(--color-text-primary)] sm:text-4xl [text-wrap:balance]">
                    Three focused products. Zero bloat.
                  </h2>
                </div>
                <p className="max-w-[46ch] text-sm leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
                  Each application solves one high-friction workflow end to end,
                  with plain-language guides and transparent custody terms.
                </p>
              </div>

              {/* Product Bento Grid: 1 / 2 / 3 columns */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Product 1: Secure Upload Portal */}
                <article className="flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-6 shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-border-strong)] sm:p-8">
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] text-[var(--color-text-primary)]">
                        <UploadCloud className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-subtle)] px-3 py-1 text-xs font-semibold text-[var(--color-accent-text)]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-text)]"
                          aria-hidden="true"
                        />
                        Available in production
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[var(--color-text-primary)]">
                        Secure Upload Portal
                      </h3>
                      <p className="text-sm leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
                        Collect sensitive clinical videos or intake files through
                        a private, single-use link that streams straight into
                        your own OneDrive or Azure storage—automatically named
                        and sorted.
                      </p>
                    </div>

                    {/* Clear 3-step workflow summary */}
                    <ol className="space-y-2 border-t border-[var(--color-separator)] pt-4 text-xs text-[var(--color-text-secondary)]">
                      <li className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent-text)]" aria-hidden="true" />
                        <span>Live at the Developmental Disabilities Association (GMA Portal)</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent-text)]" aria-hidden="true" />
                        <span>No parent accounts, app installs, or third-party vaults</span>
                      </li>
                    </ol>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-separator)] pt-5">
                    <Link
                      href="/apps/upload"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--color-cta-primary-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--color-cta-primary-text)] transition-[background-color,transform] duration-150 hover:bg-[var(--color-cta-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] sm:text-sm"
                    >
                      Explore Upload Portal
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/apps/upload/privacy"
                      className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-xs font-medium text-[var(--color-text-secondary)] underline-offset-4 hover:text-[var(--color-text-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                    >
                      Privacy Policy
                    </Link>
                  </div>
                </article>

                {/* Product 2: NavigateMyDay */}
                <article className="flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-6 shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-border-strong)] sm:p-8">
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-3">
                      <NavigateIcon size={44} className="shrink-0" />
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-warning-subtle)] px-3 py-1 text-xs font-semibold text-[var(--color-warning-text)]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--color-warning-text)]"
                          aria-hidden="true"
                        />
                        iOS TestFlight Beta
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[var(--color-text-primary)]">
                        NavigateMyDay
                      </h3>
                      <p className="text-sm leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
                        Your calendar stops and go-to clinic locations, ready for
                        one-tap turn-by-turn directions. Syncs Apple and Google
                        Calendar with shared team location groups.
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-[var(--color-separator)] pt-4 text-xs text-[var(--color-text-secondary)]">
                      <li className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-terra-text)]" aria-hidden="true" />
                        <span>One-tap directions without copying addresses between apps</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-terra-text)]" aria-hidden="true" />
                        <span>Delta-synced location groups with role-based access</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-separator)] pt-5">
                    <Link
                      href="/apps/navigate"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--color-text-primary)] transition-[background-color,border-color,transform] duration-150 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] sm:text-sm"
                    >
                      Explore NavigateMyDay
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                    <a
                      href="/apps/navigate/install"
                      className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                    >
                      Install iOS Beta
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>

                {/* Product 3: Kineō (spans both columns at md so the 2-col grid has no orphan) */}
                <article className="flex flex-col md:col-span-2 lg:col-span-1 justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-6 shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-border-strong)] sm:p-8">
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-3">
                      <KineoIcon size={44} className="shrink-0" />
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-warning-subtle)] px-3 py-1 text-xs font-semibold text-[var(--color-warning-text)]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--color-warning-text)]"
                          aria-hidden="true"
                        />
                        Beta
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[var(--color-text-primary)]">
                        Kineō
                      </h3>
                      <p className="text-sm leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
                        Simple notes and invoicing for physiotherapists. Write
                        visit notes, invoice from your own price list, and keep
                        working offline on your computer and phone.
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-[var(--color-separator)] pt-4 text-xs text-[var(--color-text-secondary)]">
                      <li className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent-text)]" aria-hidden="true" />
                        <span>Visit notes and invoices, nothing else in the way</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent-text)]" aria-hidden="true" />
                        <span>Mac, Windows, iPhone and Android, coming soon</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-separator)] pt-5">
                    <Link
                      href="/apps/kineo"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--color-text-primary)] transition-[background-color,border-color,transform] duration-150 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] sm:text-sm"
                    >
                      Explore Kineō
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                    <a
                      href="mailto:support@fenna.tech?subject=Kine%C5%8D%20beta"
                      className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 py-2 text-xs font-semibold text-[var(--color-text-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                    >
                      Join the beta
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* ==================================================================
              3. ORGANIZATIONAL PRINCIPLES + TAILORED DEPLOYMENTS SPOTLIGHT
              ================================================================== */}
          <section className="border-t border-[var(--color-separator)] mx-auto max-w-6xl px-6 py-16 sm:py-24 md:px-10">
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              {/* 3 Principles Grid (7 cols) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
                <div className="space-y-2.5 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-card)]">
                  <div className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-terra-text)]">
                    01 · Human first
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-medium text-[var(--color-text-primary)]">
                    Written for busy people
                  </h3>
                  <p className="text-xs leading-[1.55] text-[var(--color-text-secondary)] sm:text-sm [text-wrap:pretty]">
                    Plain words, large hit targets, and zero unnecessary account
                    walls for families or field staff.
                  </p>
                </div>

                <div className="space-y-2.5 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-card)]">
                  <div className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-terra-text)]">
                    02 · Custody
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-medium text-[var(--color-text-primary)]">
                    Secure by default
                  </h3>
                  <p className="text-xs leading-[1.55] text-[var(--color-text-secondary)] sm:text-sm [text-wrap:pretty]">
                    Single-use signed links, scoped device tokens, and files that
                    land directly in storage you control.
                  </p>
                </div>

                <div className="space-y-2.5 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-card)]">
                  <div className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-terra-text)]">
                    03 · Craft
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-medium text-[var(--color-text-primary)]">
                    Grown with clinics
                  </h3>
                  <p className="text-xs leading-[1.55] text-[var(--color-text-secondary)] sm:text-sm [text-wrap:pretty]">
                    Shaped alongside therapists and program staff so every screen
                    matches how care actually happens.
                  </p>
                </div>
              </div>

              {/* Spotlight Card: Neutral Obsidian Contrast Card (5 cols) */}
              <div className="flex flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-spotlight)] p-6 text-[var(--color-text-on-spotlight)] shadow-[var(--shadow-raised)] sm:p-8 lg:col-span-5">
                <div className="space-y-2.5">
                  <span className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--stone-300)]">
                    Tailored deployments
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium sm:text-3xl [text-wrap:balance]">
                    Need a private upload or routing tool for your organization?
                  </h3>
                  <p className="text-sm leading-[1.6] text-[var(--stone-200)] [text-wrap:pretty]">
                    We adapt our proven clinical portals to your storage
                    provider, naming rules, and staff workflow.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-6">
                  <a
                    href="mailto:support@fenna.tech"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--stone-50)] px-5 py-2.5 text-xs font-semibold text-[var(--stone-950)] transition-[background-color,transform] duration-150 hover:bg-[var(--stone-200)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] sm:text-sm"
                  >
                    Email support@fenna.tech
                  </a>
                  <Link
                    href="/apps/upload/privacy"
                    className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-xs font-medium text-[var(--stone-200)] underline underline-offset-4 hover:text-[var(--stone-50)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                  >
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </MotionConfig>
  );
}

/* =============================================================================
   INTERACTIVE LIVE PRODUCT WORKBENCH
   ============================================================================= */
function ProductWorkbench() {
  const [activeTab, setActiveTab] = useState<"upload" | "nav">("upload");
  const [uploadPercent, setUploadPercent] = useState(100);
  const [isSimulating, setIsSimulating] = useState(false);
  const tabListRef = useRef<HTMLDivElement>(null);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    target: "upload" | "nav"
  ) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const nextTab = target === "upload" ? "nav" : "upload";
      setActiveTab(nextTab);
      const nextBtn = document.getElementById(`tab-wb-${nextTab}`);
      nextBtn?.focus();
    }
  };

  const runUploadSimulation = useCallback(() => {
    if (isSimulating) return;
    setIsSimulating(true);
    setUploadPercent(0);

    const steps = [12, 38, 64, 85, 100];
    let stepIndex = 0;

    const interval = setInterval(() => {
      stepIndex += 1;
      if (stepIndex < steps.length) {
        setUploadPercent(steps[stepIndex]);
      } else {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 280);
  }, [isSimulating]);

  return (
    <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-4 shadow-[var(--shadow-raised)]">
      {/* Workbench Tab Switcher Header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-separator)] pb-3">
        <span className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
          Product Preview
        </span>

        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Product live workbench preview"
          className="inline-flex rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-sunken)] p-0.5"
        >
          <button
            type="button"
            role="tab"
            id="tab-wb-upload"
            aria-selected={activeTab === "upload"}
            aria-controls="panel-wb-upload"
            tabIndex={activeTab === "upload" ? 0 : -1}
            onClick={() => setActiveTab("upload")}
            onKeyDown={(e) => handleTabKeyDown(e, "upload")}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96] ${
              activeTab === "upload"
                ? "bg-[var(--color-bg-surface)] text-[var(--color-text-primary)] shadow-xs"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            Upload Portal
          </button>
          <button
            type="button"
            role="tab"
            id="tab-wb-nav"
            aria-selected={activeTab === "nav"}
            aria-controls="panel-wb-nav"
            tabIndex={activeTab === "nav" ? 0 : -1}
            onClick={() => setActiveTab("nav")}
            onKeyDown={(e) => handleTabKeyDown(e, "nav")}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96] ${
              activeTab === "nav"
                ? "bg-[var(--color-bg-surface)] text-[var(--color-text-primary)] shadow-xs"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            NavigateMyDay
          </button>
        </div>
      </div>

      {/* Panels wrapped in AnimatePresence with initial={false} */}
      <AnimatePresence mode="wait" initial={false}>
        {activeTab === "upload" ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            id="panel-wb-upload"
            role="tabpanel"
            aria-labelledby="tab-wb-upload"
            tabIndex={0}
            className="space-y-3.5 rounded-2xl bg-[var(--color-bg-sunken)] p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                GMA Parent Upload Link
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-accent-text)]">
                <Shield className="h-3 w-3" aria-hidden="true" />
                Single-use token
              </span>
            </div>

            <div className="space-y-2.5 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--color-text-muted)]">
                  Child identifier
                </span>
                <span className="font-medium tabular-nums text-[var(--color-text-primary)]">
                  Infant #408 · GMA-3M
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-[var(--color-text-muted)]">Destination</span>
                <span className="truncate font-mono text-[11px] text-[var(--color-text-secondary)]">
                  OneDrive /DDA-Intake/2026-11/
                </span>
              </div>

              {/* Simulated chunked upload progress */}
              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-bg-subtle)]">
                <div
                  className="h-full rounded-full bg-[var(--color-accent-solid)] transition-[width] duration-300 ease-out"
                  style={{ width: `${uploadPercent}%` }}
                  role="progressbar"
                  aria-valuenow={uploadPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Upload progress"
                />
              </div>

              <div className="flex items-center justify-between text-[11px] tabular-nums text-[var(--color-text-secondary)]">
                <span>
                  {uploadPercent === 100
                    ? "✓ Auto-named: 2026-11-14_Infant408_GMA.mp4"
                    : `Streaming chunk: ${uploadPercent}% completed`}
                </span>
                <span>142 MB</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={runUploadSimulation}
                disabled={isSimulating}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-primary)] transition-[background-color,transform] duration-150 hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96] disabled:opacity-50"
              >
                <RotateCcw
                  className={`h-3 w-3 ${isSimulating ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                {isSimulating ? "Streaming…" : "Simulate parent upload"}
              </button>
              <Link
                href="/apps/upload"
                className="inline-flex min-h-11 items-center text-xs font-semibold text-[var(--color-text-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
              >
                Open full portal view →
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            id="panel-wb-nav"
            role="tabpanel"
            aria-labelledby="tab-wb-nav"
            tabIndex={0}
            className="space-y-3.5 rounded-2xl bg-[var(--color-bg-sunken)] p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                Today’s Route Sheet · iOS
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-warning-subtle)] px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-[var(--color-warning-text)]">
                ● 3 stops synced
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-2.5">
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-[var(--color-text-primary)]">
                    09:30 · Home Visit — Kitsilano
                  </div>
                  <div className="truncate text-[11px] text-[var(--color-text-secondary)]">
                    2140 W 12th Ave, Vancouver
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[var(--color-cta-primary-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-cta-primary-text)]">
                  Navigate ↗
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-2.5">
                <div className="min-w-0">
                  <div className="truncate text-xs font-medium text-[var(--color-text-primary)]">
                    13:00 · DDA Main Clinic
                  </div>
                  <div className="truncate text-[11px] text-[var(--color-text-muted)]">
                    Pinned place · 14 min drive
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-[var(--color-border)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-text-secondary)]">
                  Queue
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-[11px] text-[var(--color-text-muted)]">
                Apple &amp; Google Calendar sync
              </span>
              <Link
                href="/apps/navigate/docs"
                className="inline-flex min-h-11 items-center text-xs font-semibold text-[var(--color-text-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
              >
                Open NavigateMyDay &amp; Beta →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
