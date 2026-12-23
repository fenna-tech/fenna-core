"use client";

import { useState } from "react";
import { Circle, Pill } from "@/components/page-parts";

export type Guide = {
  name: string;
  steps: { title: string; body: string; link?: { href: string; label: string } }[];
};

/** Pick a product on the left, read how to get it on the right. */
export function GetStarted({ guides }: { guides: Guide[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-8 border-t border-line lg:grid-cols-9 lg:gap-0">
      <div className="lg:col-span-3">
        {guides.map((g, i) => (
          <button
            key={g.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`block min-h-12 w-full border-b border-line text-left transition-colors duration-150 hover:text-ink ${
              i === active ? "text-ink" : "text-ink-soft"
            }`}
          >
            {g.name}
          </button>
        ))}
        <div className="mt-6">
          <Pill href="/apps/install">All downloads</Pill>
        </div>
      </div>
      {/* Every guide shares one grid cell, so switching never changes the page height. */}
      <div className="grid lg:col-span-4 lg:col-start-6 lg:pt-6">
        {guides.map((g, i) => (
          <ol
            key={g.name}
            aria-label={`How to get ${g.name}`}
            className={`col-start-1 row-start-1 space-y-6 ${i === active ? "" : "invisible"}`}
          >
            {g.steps.map((s, n) => (
              <li key={s.title} className="flex gap-5">
                <Circle>{n + 1}</Circle>
                <div>
                  <p>{s.title}</p>
                  <p className="mt-1 text-ink-soft">{s.body}</p>
                  {s.link && (
                    <div className="mt-3">
                      <Pill href={s.link.href}>{s.link.label}</Pill>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        ))}
      </div>
    </div>
  );
}
