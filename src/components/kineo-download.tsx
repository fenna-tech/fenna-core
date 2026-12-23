"use client";

import { useSyncExternalStore } from "react";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { Pill } from "@/components/page-parts";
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

/** Primary button for the visitor's own OS. Until that's known it points at the platform list. */
export function KineoDownloadButton() {
  const os = useSyncExternalStore(
    noop,
    () => detectOs(navigator.userAgent, navigator.maxTouchPoints),
    () => null,
  );

  if (!os) return <Pill href="#kineo">Download kineō</Pill>;
  return (
    <Pill href={KINEO_DOWNLOADS[os]} icon={os === "iphone" ? ArrowUpRight : ArrowDownToLine}>
      {LABELS[os]}
    </Pill>
  );
}
