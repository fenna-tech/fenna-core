"use client";

import { useState } from "react";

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
    <div className="mt-1">
      <p className="text-sm text-ink-soft">
        On a computer?{" "}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="testflight-qr-panel"
          className="py-2 text-ink underline underline-offset-4"
        >
          {open ? "Hide the QR code" : "Show a QR code"}
        </button>{" "}
        {!open && "to scan with your iPhone."}
      </p>

      {open && (
        <div id="testflight-qr-panel" className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          {/* Always on white, so the iPhone camera reads it. */}
          <div className="w-fit shrink-0 rounded-xl bg-white p-3">
            <svg
              role="img"
              aria-label={`QR code that opens the ${appName} TestFlight invite`}
              viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
              className="h-32 w-32 text-[#131311]"
              shapeRendering="crispEdges"
            >
              <rect width={viewBoxSize} height={viewBoxSize} fill="#ffffff" />
              <path d={path} fill="currentColor" />
            </svg>
          </div>
          <p className="max-w-[24rem] text-sm leading-[1.6] text-ink-soft [text-wrap:pretty]">
            Point your iPhone camera at the code to open the {appName} invite
            in TestFlight.
            <span className="mt-1 block break-all font-mono">{url}</span>
          </p>
        </div>
      )}
    </div>
  );
}
