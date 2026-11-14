"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Navigation,
  Shield,
  Sparkles,
  UploadCloud,
  RotateCcw,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col overflow-hidden bg-[var(--color-bg-page)] text-[var(--color-text-primary)]">
        {/* Soft Botanical Ambient Blooms (Aria-hidden, pointer-events-none) */}
        <BackgroundLeaves />

        <SiteHeader active="home" />

        <main id="main-content" className="relative z-10 flex-1">
          {/* ==================================================================
              1. ASYMMETRIC EDITORIAL HERO + LIVE INTERACTIVE PRODUCT WORKBENCH
              ================================================================== */}
          <section className="mx-auto max-w-6xl px-6 pt-10 pb-16 sm:pt-14 sm:pb-20 md:px-10 lg:pt-16 lg:pb-24">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Mission, Headline & Key Proof Strip (7 cols) */}
              <div className="space-y-6 lg:col-span-7">
                {/* Botanical Eyebrow Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] px-3 py-1 text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-accent-text)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--color-accent-text)]" aria-hidden="true" />
                  Software with a gentle footprint
                </div>

                {/* Display Headline */}
                <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl md:text-6xl [text-wrap:balance]">
                  Quiet tools for{" "}
                  <span className="text-[var(--color-accent-text)]">
                    real-world care.
                  </span>
                </h1>

                {/* Plain-Language Lead Paragraph */}
                <p className="max-w-[62ch] text-base leading-[1.6] text-[var(--color-text-secondary)] sm:text-lg [text-wrap:pretty]">
                  fenna.tech builds calm, practical software for clinics,
                  caregivers, and field staff—turning fragile email attachments
                  and scattered daily schedules into one-step routines.
                </p>

                {/* Primary CTA + Secondary Bordered Control */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#products"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-solid)] px-6 py-3 text-sm font-semibold text-[var(--color-text-on-accent)] shadow-[var(--shadow-card)] transition hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96]"
                  >
                    Explore software suite
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </a>

                  <Link
                    href="/apps/upload"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] transition hover:bg-[var(--color-bg-subtle)] hover:border-[var(--color-border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
                  >
                    Inspect Upload Portal
                  </Link>
                </div>

                {/* Key Proof Strip */}
                <dl className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-4 border-t border-[var(--color-separator)] pt-6 sm:grid-cols-3">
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
                  <div className="col-span-2 sm:col-span-1">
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
              2. BENTO PRODUCT SUITE (#products)
              ================================================================== */}
          <section
            id="products"
            className="scroll-mt-24 border-t border-[var(--color-separator)] bg-[var(--color-bg-subtle)]/40 px-6 py-16 sm:py-24 md:px-10"
          >
            <div className="mx-auto max-w-6xl space-y-10">
              {/* Section Header */}
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-accent-text)]">
                    Software catalog
                  </p>
                  <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-4xl [text-wrap:balance]">
                    Two focused products. Zero bloat.
                  </h2>
                </div>
                <p className="max-w-[48ch] text-sm leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
                  Every tool solves one high-friction workflow end to end, with
                  plain-language guides and transparent privacy terms right on the
                  surface.
                </p>
              </div>

              {/* Bento Grid: Secure Upload Portal + NavigateMyDay */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Product 1: Secure Upload Portal */}
                <article className="surface-card card-outer-lg flex flex-col justify-between rounded-[28px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-[var(--shadow-card)] transition-[transform,border-color,box-shadow] duration-150 motion-safe:hover:-translate-y-0.5 hover:border-[var(--color-border)] sm:p-7">
                  <div className="space-y-5">
                    {/* Top Status & Icon */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
                        <UploadCloud className="h-5 w-5" aria-hidden="true" />
                      </div>
                      {/* Redundant status cue: Dot + Text */}
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--color-accent-text)]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-text)]"
                          aria-hidden="true"
                        />
                        Available in production
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--color-text-primary)]">
                        Secure Upload Portal
                      </h3>
                      <p className="text-sm leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
                        Collect sensitive clinical videos or intake files through a
                        private, one-time link that streams straight into your own
                        OneDrive or Azure storage—automatically named and sorted.
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-[var(--color-separator)] pt-4 text-xs text-[var(--color-text-secondary)]">
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-[var(--color-accent-text)] shrink-0" aria-hidden="true" />
                        <span>Live at the Developmental Disabilities Association (GMA Portal)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-[var(--color-accent-text)] shrink-0" aria-hidden="true" />
                        <span>No parent accounts, app installs, or third-party vaults</span>
                      </li>
                    </ul>
                  </div>

                  {/* Verb-First, Destination-Specific Links */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-separator)] pt-4">
                    <Link
                      href="/apps/upload"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--color-accent-solid)] px-4 py-2.5 text-xs font-semibold text-[var(--color-text-on-accent)] transition hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96] sm:text-sm"
                    >
                      Explore Upload Portal
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/apps/upload/docs"
                      className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-xs font-medium text-[var(--color-text-secondary)] underline-offset-4 hover:text-[var(--color-text-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                    >
                      Read Upload documentation
                    </Link>
                  </div>
                </article>

                {/* Product 2: NavigateMyDay */}
                <article className="surface-card card-outer-lg flex flex-col justify-between rounded-[28px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 shadow-[var(--shadow-card)] transition-[transform,border-color,box-shadow] duration-150 motion-safe:hover:-translate-y-0.5 hover:border-[var(--color-border)] sm:p-7">
                  <div className="space-y-5">
                    {/* Top Status & Icon */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
                        <Navigation className="h-5 w-5" aria-hidden="true" />
                      </div>
                      {/* Warm Ochre Beta Status Badge (Hue 72° separated from Fern 153°) */}
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-warning-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--color-warning-text)]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--color-warning-text)]"
                          aria-hidden="true"
                        />
                        iOS TestFlight Beta
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--color-text-primary)]">
                        NavigateMyDay
                      </h3>
                      <p className="text-sm leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
                        Your calendar stops and go-to clinic locations, ready for
                        one-tap turn-by-turn directions. Syncs Apple and Google
                        Calendar with shared team location groups.
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-[var(--color-separator)] pt-4 text-xs text-[var(--color-text-secondary)]">
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-[var(--color-accent-text)] shrink-0" aria-hidden="true" />
                        <span>One-tap directions without copying addresses between apps</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-[var(--color-accent-text)] shrink-0" aria-hidden="true" />
                        <span>Delta-synced location groups with role-based access</span>
                      </li>
                    </ul>
                  </div>

                  {/* Verb-First, Destination-Specific Links */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-separator)] pt-4">
                    <Link
                      href="/apps/navigate/docs"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-sunken)] px-4 py-2.5 text-xs font-semibold text-[var(--color-text-primary)] transition hover:bg-[var(--color-bg-surface)] hover:border-[var(--color-border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96] sm:text-sm"
                    >
                      Explore NavigateMyDay
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                    <a
                      href="/apps/navigate/install"
                      className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 py-2 text-xs font-semibold text-[var(--color-accent-text)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                    >
                      Install iOS Beta
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* ==================================================================
              3. THREE CLINICAL PILLARS + PERMANENT DARK-CANOPY SPOTLIGHT
              ================================================================== */}
          <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24 md:px-10">
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              {/* 3 Pillars Grid (7 cols) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
                <div className="surface-card space-y-2.5 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-card)]">
                  <div className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-accent-text)]">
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

                <div className="surface-card space-y-2.5 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-card)]">
                  <div className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-accent-text)]">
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

                <div className="surface-card space-y-2.5 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-card)]">
                  <div className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-accent-text)]">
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

              {/* Spotlight Card: Uses --color-bg-spotlight so it stays rich canopy green in BOTH themes! (5 cols) */}
              <div className="flex flex-col justify-between rounded-[28px] border border-fern-800 bg-[var(--color-bg-spotlight)] p-6 text-[var(--color-text-on-spotlight)] shadow-[var(--shadow-raised)] sm:p-7 lg:col-span-5 dark:border-stone-800">
                <div className="space-y-2.5">
                  <span className="text-xs font-semibold tracking-[0.05em] uppercase text-fern-300">
                    Tailored deployments
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium sm:text-3xl [text-wrap:balance]">
                    Need a private upload or routing tool for your organization?
                  </h3>
                  <p className="text-sm leading-[1.6] text-stone-200 [text-wrap:pretty]">
                    We adapt our proven clinical portals to your storage provider,
                    naming rules, and staff workflow.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-6">
                  <a
                    href="mailto:support@fenna.tech"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-fern-200 px-5 py-2.5 text-xs font-semibold text-stone-950 transition hover:bg-fern-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96] sm:text-sm"
                  >
                    Email support@fenna.tech
                  </a>
                  <Link
                    href="/apps/upload/docs/for-organizations"
                    className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-xs font-medium text-fern-200 underline underline-offset-4 hover:text-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                  >
                    See organization guide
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

{/* =============================================================================
    INTERACTIVE LIVE PRODUCT WORKBENCH (Client component logic)
    ============================================================================= */}
function ProductWorkbench() {
  const [activeTab, setActiveTab] = useState<"upload" | "nav">("upload");
  const [uploadPercent, setUploadPercent] = useState(100);
  const [isSimulating, setIsSimulating] = useState(false);
  const tabListRef = useRef<HTMLDivElement>(null);

  // Roving keyboard navigation for ARIA tablist
  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, target: "upload" | "nav") => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const nextTab = target === "upload" ? "nav" : "upload";
      setActiveTab(nextTab);
      const nextBtn = document.getElementById(`tab-wb-${nextTab}`);
      nextBtn?.focus();
    }
  };

  // Simulate an upload stream with progress bar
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
    <div className="surface-raised card-outer-lg rounded-[28px] border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-4 shadow-[var(--shadow-raised)]">
      {/* Workbench Tab Switcher Header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-separator)] pb-3">
        <span className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--color-text-muted)]">
          Interactive Preview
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

      {/* Panels wrapped in AnimatePresence with initial={false} and fast opacity transition */}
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
            className="card-inner-lg space-y-3.5 rounded-2xl bg-[var(--color-bg-sunken)] p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                GMA Parent Upload Link
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-accent-text)]">
                <Shield className="h-3 w-3" aria-hidden="true" />
                Single-use token
              </span>
            </div>

            <div className="space-y-2.5 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--color-text-muted)]">Child identifier</span>
                <span className="font-medium tabular-nums text-[var(--color-text-primary)]">
                  Infant #408 · GMA-3M
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--color-text-muted)]">Destination</span>
                <span className="font-mono text-[11px] text-[var(--color-accent-text)]">
                  OneDrive /DDA-Intake/2026-11/
                </span>
              </div>

              {/* Simulated chunked upload progress */}
              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-bg-subtle)]">
                <div
                  className="h-full rounded-full bg-[var(--color-accent-solid)] transition-all duration-300 ease-out"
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
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-primary)] transition hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96] disabled:opacity-50"
              >
                <RotateCcw className={`h-3 w-3 ${isSimulating ? "animate-spin" : ""}`} aria-hidden="true" />
                {isSimulating ? "Streaming..." : "Simulate parent upload"}
              </button>
              <Link
                href="/apps/upload"
                className="inline-flex min-h-11 items-center text-xs font-semibold text-[var(--color-accent-text)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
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
            className="card-inner-lg space-y-3.5 rounded-2xl bg-[var(--color-bg-sunken)] p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                Today’s Route Sheet · iOS
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-warning-subtle)] px-2 py-0.5 text-[11px] font-medium tabular-nums text-[var(--color-warning-text)]">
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
                <span className="shrink-0 rounded-full bg-[var(--color-accent-solid)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-text-on-accent)]">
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
                className="text-xs font-semibold text-[var(--color-accent-text)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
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

{/* =============================================================================
    BACKGROUND BOTANICAL LEAF ACCENTS (Semantic tokens, aria-hidden)
    ============================================================================= */}
function BackgroundLeaves() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-32 -right-20 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle_at_center,var(--bloom-leaf),transparent_68%)] blur-2xl" />
      <div className="absolute top-1/3 -left-24 h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle_at_center,var(--bloom-moss),transparent_70%)] blur-2xl" />
      <div className="absolute right-[12%] bottom-[-4rem] h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(circle_at_center,var(--bloom-mist),transparent_70%)]" />

      {/* Subtle Botanical Leaf Outline Graphic */}
      <svg
        className="absolute top-24 right-[8%] h-40 w-40 text-[var(--color-accent-subtle)] opacity-40 md:h-52 md:w-52"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M100 20C70 55 45 90 45 120c0 35 25 55 55 55s55-20 55-55c0-30-25-65-55-100Z"
          fill="currentColor"
        />
        <path
          d="M100 40c0 50 0 90 0 120"
          stroke="var(--color-accent-text)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.3"
        />
      </svg>
    </div>
  );
}
