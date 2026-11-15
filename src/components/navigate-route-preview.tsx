"use client";

import { useState } from "react";
import { Calendar, MapPin, Navigation, Users } from "lucide-react";

type SampleStop = {
  id: string;
  time: string;
  title: string;
  location: string;
  tag: string;
  eta: string;
};

const SAMPLE_STOPS: SampleStop[] = [
  {
    id: "rounds",
    time: "08:45",
    title: "Morning clinic rounds",
    location: "410 Main St · Pinned place",
    tag: "Calendar",
    eta: "12 min",
  },
  {
    id: "oak",
    time: "10:30",
    title: "Home visit · Oak St",
    location: "1842 Oak St, Suite 2B",
    tag: "Home visit",
    eta: "18 min",
  },
  {
    id: "checkin",
    time: "13:15",
    title: "Care team check-in",
    location: "Eastside Annex · Shared group",
    tag: "Team place",
    eta: "9 min",
  },
];

export function NavigateRoutePreview() {
  const [selectedId, setSelectedId] = useState<string>("oak");
  const selectedStop =
    SAMPLE_STOPS.find((stop) => stop.id === selectedId) ?? SAMPLE_STOPS[0];

  return (
    <div
      className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-raised)]"
      aria-label="NavigateMyDay today's route preview"
    >
      {/* Card Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--color-separator)] pb-3.5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)]">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[var(--color-text-primary)]">
              Today&apos;s Route
            </p>
            <p className="text-[11px] text-[var(--color-text-muted)]">
              Apple &amp; Google Calendar synced
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-subtle)] px-2.5 py-1 text-[11px] font-semibold tabular-nums text-[var(--color-accent-text)]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-text)]"
            aria-hidden="true"
          />
          3 stops
        </span>
      </div>

      {/* Stops List */}
      <div className="mt-3.5 space-y-2.5">
        {SAMPLE_STOPS.map((stop) => {
          const isSelected = stop.id === selectedId;
          return (
            <button
              key={stop.id}
              type="button"
              onClick={() => setSelectedId(stop.id)}
              aria-pressed={isSelected}
              className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left transition-[background-color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.99] ${
                isSelected
                  ? "border-[var(--color-accent-border)] bg-[var(--color-accent-subtle)]/60"
                  : "border-[var(--color-border-subtle)] bg-[var(--color-bg-sunken)] hover:border-[var(--color-border)] hover:bg-[var(--color-bg-surface-hover)]"
              }`}
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-medium tabular-nums text-[var(--color-text-muted)]">
                    {stop.time}
                  </span>
                  <span className="truncate text-sm font-semibold text-[var(--color-text-primary)]">
                    {stop.title}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)]">
                  <MapPin
                    className="h-3 w-3 shrink-0 text-[var(--color-text-muted)]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{stop.location}</span>
                </div>
              </div>

              <span
                className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "bg-[var(--color-cta-primary-bg)] text-[var(--color-cta-primary-text)]"
                    : "border border-[var(--color-border)] bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]"
                }`}
              >
                <Navigation className="h-3 w-3" aria-hidden="true" />
                Navigate
              </span>
            </button>
          );
        })}
      </div>

      {/* Footer Handoff Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-separator)] pt-3 text-xs text-[var(--color-text-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5 text-[var(--color-accent-text)]" aria-hidden="true" />
          <span>
            Ready for <strong className="font-semibold text-[var(--color-text-primary)]">{selectedStop.title}</strong> ({selectedStop.eta})
          </span>
        </span>
        <span className="text-[11px] text-[var(--color-text-muted)]">
          Apple Maps · Google Maps
        </span>
      </div>
    </div>
  );
}
