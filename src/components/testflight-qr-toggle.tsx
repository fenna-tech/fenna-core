"use client";

import { useState } from "react";
import { QrCode, X } from "lucide-react";

/** `qr` comes from getQrSvgData on the server, so the QR encoder never ships to the browser. */
export function TestFlightQrToggle({
  url,
  qr: { viewBoxSize, path },
  appName = "NavigateMyDay",
}: {
  url: string;
  qr: { viewBoxSize: number; path: string };
  appName?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="contents">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="testflight-qr-panel"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-4 py-2.5 text-xs font-medium text-[var(--color-text-primary)] transition hover:bg-[var(--color-bg-subtle)] hover:border-[var(--color-border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] sm:text-sm"
      >
        {open ? (
          <>
            <X className="h-4 w-4" aria-hidden="true" />
            Hide QR code
          </>
        ) : (
          <>
            <QrCode className="h-4 w-4" aria-hidden="true" />
            Scan QR on iPhone
          </>
        )}
      </button>

      {open && (
        <div
          id="testflight-qr-panel"
          className="mt-4 flex w-full flex-col items-center gap-4 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-sunken)] p-5 sm:flex-row sm:items-center sm:gap-6"
        >
          {/* Always render QR on a crisp white card for reliable iPhone camera scanning */}
          <div className="shrink-0 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-3 shadow-xs">
            <svg
              role="img"
              aria-label={`QR code to open ${appName} on Apple TestFlight`}
              viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
              className="h-32 w-32 text-[#131311]"
              shapeRendering="crispEdges"
            >
              <rect width={viewBoxSize} height={viewBoxSize} fill="#ffffff" />
              <path d={path} fill="currentColor" />
            </svg>
          </div>

          <div className="space-y-1.5 text-center sm:text-left">
            <p className="text-sm font-semibold text-[var(--color-text-primary)]">
              Open Camera on your iPhone
            </p>
            <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] [text-wrap:pretty]">
              Point your iPhone camera at this code to open the{" "}
              <strong className="font-medium text-[var(--color-text-primary)]">
                {appName}
              </strong>{" "}
              TestFlight invite directly.
            </p>
            <p className="break-all font-mono text-[11px] text-[var(--color-text-muted)]">
              {url}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
