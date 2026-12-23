"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Circle } from "@/components/page-parts";

const LANES = ["Staff", "Family", "OneDrive"];

const STEPS = [
  {
    lane: 0,
    title: "Staff create a private link",
    body: "They sign in with a Microsoft work account and get a link meant for one family.",
  },
  {
    lane: 1,
    title: "The family opens it on their phone",
    body: "There’s no app to install and no account to create.",
  },
  {
    lane: 1,
    title: "They upload one video",
    body: "Large videos are sent in pieces, so a dropped connection doesn’t mean starting over.",
  },
  {
    lane: 2,
    title: "The video lands in OneDrive",
    body: "It’s named the way the clinic files its records, and the link stops working.",
  },
  {
    lane: 0,
    title: "Staff get an email",
    body: "The email links straight to the file.",
  },
];

const x = (step: number) => ((step + 0.5) / STEPS.length) * 100;
const y = (lane: number) => ((lane + 0.5) / LANES.length) * 100;

const ARROW =
  "inline-flex size-11 items-center justify-center rounded-full border border-line bg-pill transition-colors duration-150 hover:bg-pill-hover";

/** One upload, step by step: who has it at each point. */
export function PortalWorkflow() {
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const move = (by: number) => setStep((s) => (s + by + STEPS.length) % STEPS.length);

  return (
    <div role="group" aria-label="One upload, step by step">
      <div className="grid grid-cols-[5rem_1fr] text-sm text-ink-soft lg:grid-cols-[6.5rem_1fr]">
        <div />
        <div aria-hidden="true" className="grid grid-cols-5 border-l border-line text-center">
          {STEPS.map((s, i) => (
            <span
              key={s.title}
              className={`border-r border-line py-2 tabular-nums ${i === step ? "text-ink" : ""}`}
            >
              {i + 1}
            </span>
          ))}
        </div>
        <div aria-hidden="true" className="grid h-66 grid-rows-3 border-t border-line lg:h-86">
          {LANES.map((lane) => (
            <span key={lane} className="flex items-center border-b border-line">
              {lane}
            </span>
          ))}
        </div>
        <div className="relative border-t border-l border-line">
          <div aria-hidden="true" className="absolute inset-0 grid grid-cols-5 grid-rows-3">
            {Array.from({ length: STEPS.length * LANES.length }, (_, i) => (
              <span key={i} className="border-r border-b border-line" />
            ))}
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
          >
            <polyline
              points={STEPS.map((s, i) => `${x(i)},${y(s.lane)}`).join(" ")}
              fill="none"
              stroke="currentColor"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {STEPS.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setStep(i)}
              aria-label={`Step ${i + 1}: ${s.title}`}
              aria-current={i === step ? "step" : undefined}
              style={{ left: `${x(i)}%`, top: `${y(s.lane)}%` }}
              className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center"
            >
              <span
                className={`rounded-full border border-ink ${i === step ? "size-3.5 bg-ink" : "size-2.5 bg-page"}`}
              />
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 flex items-start gap-5">
        <Circle>{step + 1}</Circle>
        <div aria-live="polite" className="min-h-24 flex-1">
          <p>{current.title}</p>
          <p className="mt-1 max-w-[44ch] text-ink-soft">{current.body}</p>
        </div>
        <div className="flex gap-1">
          <button type="button" className={ARROW} onClick={() => move(-1)} aria-label="Previous step">
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button type="button" className={ARROW} onClick={() => move(1)} aria-label="Next step">
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
