"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Play, ShieldCheck } from "lucide-react";

export interface WorkflowStep {
  number: string;
  role: string;
  tabLabel: string;
  title: string;
  description: string;
  codeSnippet: string;
  detailPoints: string[];
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: "01",
    role: "Clinic staff",
    tabLabel: "Create link",
    title: "Clinic generates a single-use private link",
    description:
      "Staff select the infant or client identifier in the clinic dashboard and generate a one-time cryptographic upload token. The link is sent to the family via SMS, email, or printed care card.",
    codeSnippet: "POST /api/links → https://upload.develop.bc.ca/u/tok_9f8a2c (Valid: single upload, 72h expiry)",
    detailPoints: [
      "Zero recipient accounts or passwords required",
      "Cryptographically signed single-use token",
      "Immediate expiration upon successful transfer",
    ],
  },
  {
    number: "02",
    role: "Parent / Sender",
    tabLabel: "Open on phone",
    title: "Parent opens the link on their mobile device",
    description:
      "No app installation, account creation, or App Store download. The responsive web portal loads instantly in Safari or Chrome, asking only for the video recording and recording date.",
    codeSnippet: "GET /u/tok_9f8a2c → Responsive mobile intake portal (16px text prevents iOS auto-zoom)",
    detailPoints: [
      "Works on any modern iOS or Android browser",
      "Accessible touch targets and high-contrast guide",
      "Plain-language consent and recording instructions",
    ],
  },
  {
    number: "03",
    role: "Direct cloud stream",
    tabLabel: "Upload video",
    title: "Video streams directly into clinic storage",
    description:
      "The video file streams directly in chunks to the clinic’s own Microsoft OneDrive or Azure tenant. fenna.tech servers never store or retain a copy of the sensitive clinical video.",
    codeSnippet: "PUT Graph API UploadSession → Chunked direct stream (100% complete · Token retired)",
    detailPoints: [
      "Chunked upload handles high-definition clinical video",
      "Resilient to mobile connection interruptions",
      "Custody stays with your clinic’s cloud tenant",
    ],
  },
  {
    number: "04",
    role: "Automated triage",
    tabLabel: "Sorted & notified",
    title: "Auto-named in OneDrive + instant clinical email alert",
    description:
      "Files are standardized into your clinical naming convention (YYYY-MM-DD_ChildID_GMA.mp4) and dropped into the therapist’s folder. Clinical staff immediately receive a notification email with a direct link.",
    codeSnippet: "Saved: /GMA-Uploads/2026-11-14_Infant408_GMA.mp4 · Instant alert sent to clinic@develop.bc.ca",
    detailPoints: [
      "Standardized filenames prevent misfiled records",
      "Automated email notification with secure deep link",
      "Audit trail records upload timestamp and size",
    ],
  },
];

/**
 * Interactive 4-Stage GMA Workflow Walkthrough Stepper
 * Renders tabbed pipeline selector, live code preview, and progression controls.
 */
export function GmaWorkflowStepper() {
  const [activeStep, setActiveStep] = useState(0);
  const [simulatedProgress, setSimulatedProgress] = useState<number | null>(null);

  const step = WORKFLOW_STEPS[activeStep];

  const handleSimulate = () => {
    setSimulatedProgress(18);
    const t1 = setTimeout(() => setSimulatedProgress(64), 220);
    const t2 = setTimeout(() => setSimulatedProgress(100), 520);
    const t3 = setTimeout(() => setSimulatedProgress(null), 2500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  };

  return (
    <div className="surface-card rounded-[28px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 sm:p-6 shadow-sm space-y-5">
      {/* Stepper Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-subtle)] pb-4">
        <div>
          <span className="text-xs font-medium text-[var(--color-accent-text)]">
            Interactive Walkthrough
          </span>
          <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-[var(--color-text-primary)]">
            4-Stage Parent Upload Flow
          </h3>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-subtle)] px-3 py-1 font-mono text-xs font-semibold tabular-nums text-[var(--color-accent-text)]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Step {activeStep + 1} of 4
        </div>
      </div>

      {/* Step Selector Tabs (role="tablist") */}
      <div
        role="tablist"
        aria-label="Upload workflow stages"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {WORKFLOW_STEPS.map((s, index) => {
          const isSelected = activeStep === index;
          return (
            <button
              key={s.number}
              type="button"
              role="tab"
              id={`workflow-tab-${index}`}
              aria-selected={isSelected}
              aria-controls={`workflow-panel-${index}`}
              onClick={() => {
                setActiveStep(index);
                setSimulatedProgress(null);
              }}
              className={`btn-press group relative flex flex-col items-start rounded-xl border p-3 text-start transition-[background-color,border-color,box-shadow,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96] ${
                isSelected
                  ? "border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)] shadow-2xs"
                  : "border-[var(--color-border-subtle)] bg-[var(--color-bg-sunken)] hover:bg-[var(--color-bg-subtle)]"
              }`}
            >
              <span
                className={`font-mono text-xs font-semibold tabular-nums ${
                  isSelected
                    ? "text-[var(--color-accent-text)]"
                    : "text-[var(--color-text-muted)]"
                }`}
              >
                {s.number} · {s.role.split(" ")[0]}
              </span>
              <span
                className={`mt-1 text-xs font-semibold ${
                  isSelected
                    ? "text-[var(--color-text-primary)]"
                    : "text-[var(--color-text-secondary)]"
                }`}
              >
                {s.tabLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Step Display Panel */}
      <div
        role="tabpanel"
        id={`workflow-panel-${activeStep}`}
        aria-labelledby={`workflow-tab-${activeStep}`}
        className="rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-sunken)] p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-bg-surface)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-accent-text)] border border-[var(--color-border-subtle)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-text)]" aria-hidden="true" />
            {step.role}
          </span>
          <span className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
            Stage {step.number} / 04
          </span>
        </div>

        <div>
          <h4 className="font-[family-name:var(--font-display)] text-xl font-medium tracking-tight text-[var(--color-text-primary)] [text-wrap:balance]">
            {step.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)] [text-wrap:pretty]">
            {step.description}
          </p>
        </div>

        {/* Feature Points */}
        <ul className="grid gap-2 sm:grid-cols-3 pt-1">
          {step.detailPoints.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 rounded-lg bg-[var(--color-bg-surface)] p-2.5 text-xs text-[var(--color-text-secondary)] border border-[var(--color-border-subtle)]/70 shadow-2xs"
            >
              <Check className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent-text)] mt-0.5" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Simulated Technical Payload / Readout */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-[var(--color-text-muted)]">
            <span>Protocol trace &amp; endpoint validation</span>
            <span className="font-mono">HTTPS TLS 1.3</span>
          </div>
          <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-3 font-mono text-xs text-[var(--color-accent-text)] overflow-x-auto shadow-2xs">
            {step.codeSnippet}
          </div>
        </div>

        {/* Live Simulation Trigger (Especially fun on Step 3) */}
        {activeStep === 2 && (
          <div className="rounded-xl border border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)]/50 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--color-accent-text)]">
                Direct Upload Simulation
              </span>
              <button
                type="button"
                onClick={handleSimulate}
                className="btn-press inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-solid)] px-3 py-1 text-xs font-semibold text-[var(--color-text-on-accent)] shadow-2xs hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96]"
              >
                <Play className="h-3 w-3" aria-hidden="true" />
                {simulatedProgress === null ? "Test chunked upload" : "Re-test stream"}
              </button>
            </div>
            {simulatedProgress !== null && (
              <div className="space-y-1 pt-1">
                <div className="h-2 w-full rounded-full bg-[var(--color-bg-surface)] overflow-hidden">
                  <div
                    className="h-full w-full origin-left bg-[var(--color-accent-solid)] transition-transform duration-300 ease-out rtl:origin-right"
                    style={{ transform: `scaleX(${simulatedProgress / 100})` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[var(--color-text-secondary)]">
                  <span>Chunk {simulatedProgress === 100 ? "4 of 4" : simulatedProgress > 20 ? "3 of 4" : "1 of 4"}</span>
                  <span className="font-bold text-[var(--color-accent-text)]">
                    {simulatedProgress === 100 ? "✓ Complete, token retired" : `${simulatedProgress}% streamed`}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Stepper Navigation Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-[var(--color-border-subtle)]">
          <button
            type="button"
            disabled={activeStep === 0}
            onClick={() => {
              setActiveStep((prev) => Math.max(0, prev - 1));
              setSimulatedProgress(null);
            }}
            className="btn-press inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-text-primary)] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Previous
          </button>

          <span className="text-xs font-mono tabular-nums text-[var(--color-text-muted)]">
            {activeStep + 1} / 4
          </span>

          <button
            type="button"
            disabled={activeStep === 3}
            onClick={() => {
              setActiveStep((prev) => Math.min(3, prev + 1));
              setSimulatedProgress(null);
            }}
            className="btn-press inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--color-accent-solid)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-text-on-accent)] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96]"
          >
            Next step
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
