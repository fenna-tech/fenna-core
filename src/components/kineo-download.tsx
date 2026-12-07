"use client";

import { useSyncExternalStore } from "react";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { KINEO_DOWNLOADS, MAC_REQUIREMENT } from "@/lib/kineo-downloads";

type Os = keyof typeof KINEO_DOWNLOADS;

const LABELS: Record<Os, string> = {
  mac: "Download for Mac",
  windows: "Download for Windows",
  linux: "Download for Linux",
  iphone: "Join the public beta on iPhone",
};

export function detectOs(ua: string, touchPoints = 0): Os | null {
  if (/iPhone|iPod/.test(ua)) return "iphone";
  if (/Android/.test(ua)) return null;
  // iPadOS reports itself as a Mac; a touch screen gives it away.
  if (/Macintosh|Mac OS X/.test(ua)) return touchPoints > 1 ? null : "mac";
  if (/Windows/.test(ua)) return "windows";
  if (/Linux|X11/.test(ua)) return "linux";
  return null;
}

const noop = () => () => {};

/** Big button for the visitor's own OS. Renders nothing until detected, so the platform list below always works. */
export function KineoDownloadButton() {
  const os = useSyncExternalStore(
    noop,
    () => detectOs(navigator.userAgent, navigator.maxTouchPoints),
    () => null,
  );

  if (!os) return null;
  const Icon = os === "iphone" ? ArrowUpRight : ArrowDownToLine;

  return (
    <div className="mt-8 space-y-3">
      {os === "mac" && (
        <p className="text-sm text-[var(--color-text-secondary)]">{MAC_REQUIREMENT}</p>
      )}
      <a
        href={KINEO_DOWNLOADS[os]}
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-cta-primary-bg)] px-6 py-3 text-sm font-semibold text-[var(--color-cta-primary-text)] shadow-[var(--shadow-card)] transition-[background-color,transform] duration-150 hover:bg-[var(--color-cta-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
      >
        {LABELS[os]}
        <Icon className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
