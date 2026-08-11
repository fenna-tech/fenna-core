"use client";

import { usePathname } from "next/navigation";
import { FormEvent, useEffect, useId, useState } from "react";
import { Lock } from "lucide-react";

/** Slugs under “Using the portal (DDA)” in content/_meta.js */
const DDA_DOC_SLUGS = new Set([
  "what-is-dda",
  "for-clinic-staff",
  "creating-a-parent-link",
  "for-parents",
  "after-an-upload",
  "how-it-works",
]);

const STORAGE_KEY = "dda-docs-unlocked";
const PASSWORD = "develop.bc.ca";

function isDdaProtectedPath(pathname: string | null): boolean {
  if (!pathname) return false;
  const match = pathname.match(/^\/secure-upload-portal\/docs\/([^/]+)/);
  if (!match) return false;
  return DDA_DOC_SLUGS.has(match[1]);
}

export function DdaDocsPasswordGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const needsGate = isDdaProtectedPath(pathname);
  const inputId = useId();
  const [status, setStatus] = useState<"checking" | "locked" | "unlocked">(
    needsGate ? "checking" : "unlocked",
  );
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!needsGate) {
      setStatus("unlocked");
      return;
    }
    try {
      setStatus(
        window.localStorage.getItem(STORAGE_KEY) === "1"
          ? "unlocked"
          : "locked",
      );
    } catch {
      setStatus("locked");
    }
  }, [needsGate]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password === PASSWORD) {
      try {
        window.localStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Still unlock this session if storage is unavailable.
      }
      setError(false);
      setPassword("");
      setStatus("unlocked");
      return;
    }
    setError(true);
  }

  if (!needsGate || status === "unlocked") {
    return children;
  }

  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4 py-16">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${inputId}-title`}
        className="w-full max-w-md rounded-2xl border border-forest/15 bg-card p-6 shadow-lg shadow-forest/5 sm:p-8"
      >
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-mist text-forest">
          <Lock className="h-5 w-5" aria-hidden />
        </div>
        <h2
          id={`${inputId}-title`}
          className="font-[family-name:var(--font-display)] text-2xl text-ink"
        >
          DDA docs are password protected
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Enter the clinic password to view the GMA Parent Upload Portal guides.
        </p>
        {status === "checking" ? (
          <p className="mt-6 text-sm text-ink-soft">Checking access…</p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor={inputId}
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                Password
              </label>
              <input
                id={inputId}
                type="password"
                name="password"
                autoComplete="current-password"
                autoFocus
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (error) setError(false);
                }}
                className="w-full rounded-xl border border-forest/20 bg-cream px-3.5 py-2.5 text-ink outline-none transition placeholder:text-ink-soft/50 focus:border-moss focus:ring-2 focus:ring-moss/25"
                placeholder="Enter password"
                aria-invalid={error}
                aria-describedby={error ? `${inputId}-error` : undefined}
              />
              {error ? (
                <p
                  id={`${inputId}-error`}
                  className="mt-2 text-sm text-red-700 dark:text-red-300"
                  role="alert"
                >
                  That password isn’t correct. Try again.
                </p>
              ) : null}
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-ink"
            >
              Unlock
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
