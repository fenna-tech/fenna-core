"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Shield, RotateCcw } from "lucide-react";

/* =============================================================================
   INTERACTIVE LIVE PRODUCT WORKBENCH
   ============================================================================= */
export function ProductWorkbench() {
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
        <span className="text-xs font-medium text-[var(--color-text-muted)]">
          Product preview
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
      <MotionConfig reducedMotion="user">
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
                    : `Uploading: ${uploadPercent}%`}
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
                Today’s stops · iOS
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
                Read the NavigateMyDay guide →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </MotionConfig>
    </div>
  );
}
