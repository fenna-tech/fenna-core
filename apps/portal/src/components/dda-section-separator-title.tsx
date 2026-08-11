"use client";

import { useEffect, useState } from "react";
import { Lock } from "lucide-react";

export const DDA_DOCS_STORAGE_KEY = "dda-docs-unlocked";
export const DDA_DOCS_UNLOCK_EVENT = "dda-docs-unlock-request";
export const DDA_DOCS_UNLOCKED_EVENT = "dda-docs-unlocked";

function readUnlocked(): boolean {
  try {
    return window.localStorage.getItem(DDA_DOCS_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

/** Sidebar separator label for the password-protected DDA clinic section. */
export function DdaSectionSeparatorTitle() {
  const [unlocked, setUnlocked] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUnlocked(readUnlocked());
    setReady(true);

    function onUnlocked() {
      setUnlocked(true);
    }
    function onStorage(event: StorageEvent) {
      if (event.key === DDA_DOCS_STORAGE_KEY) {
        setUnlocked(event.newValue === "1");
      }
    }

    window.addEventListener(DDA_DOCS_UNLOCKED_EVENT, onUnlocked);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(DDA_DOCS_UNLOCKED_EVENT, onUnlocked);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  if (ready && unlocked) {
    return <span>Using the portal (DDA)</span>;
  }

  // Locked (and pre-hydration): clickable row with a clear lock affordance.
  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        window.dispatchEvent(new Event(DDA_DOCS_UNLOCK_EVENT));
      }}
      className="group -mx-2 flex w-[calc(100%+1rem)] cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-semibold text-gray-900 transition hover:bg-black/5 dark:text-gray-100 dark:hover:bg-white/10"
      title="Unlock DDA clinic docs"
      aria-label="Using the portal (DDA), locked. Click to unlock."
    >
      <span className="min-w-0 flex-1">Using the portal (DDA)</span>
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-mist px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-forest uppercase">
        <Lock className="h-3 w-3" strokeWidth={2.5} aria-hidden />
        Locked
      </span>
    </button>
  );
}
