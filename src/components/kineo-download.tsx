"use client";

import { useSyncExternalStore } from "react";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { KINEO_DOWNLOADS } from "@/lib/kineo-downloads";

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

/** Primary button for the visitor's own OS. Renders nothing until detected, so the platform list below always works. */
export function KineoDownloadButton() {
  const os = useSyncExternalStore(
    noop,
    () => detectOs(navigator.userAgent, navigator.maxTouchPoints),
    () => null,
  );

  if (!os) return null;
  const Icon = os === "iphone" ? ArrowUpRight : ArrowDownToLine;

  return (
    <a
      href={KINEO_DOWNLOADS[os]}
      className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--color-accent-solid)] px-6 py-3 text-[15px] font-medium text-[var(--color-text-on-accent)] transition-colors duration-150 hover:bg-[var(--color-accent-solid-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2"
    >
      {LABELS[os]}
      <Icon className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
