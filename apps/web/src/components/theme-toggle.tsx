"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const BUTTON_CLASS =
  "flex h-9 w-9 items-center justify-center rounded-full border border-forest/15 bg-card/50 text-forest backdrop-blur transition hover:border-forest/30 hover:bg-card/80";

const subscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // Returns false on the server and during hydration, true afterwards.
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  // The resolved theme is only known on the client, so reserve the space and
  // fill it in later to keep the server and client markup identical.
  if (!hydrated) {
    return <span className={BUTTON_CLASS} aria-hidden />;
  }

  const isDark = resolvedTheme === "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={BUTTON_CLASS}
      aria-label={label}
      title={label}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px]" />
      ) : (
        <Moon className="h-[18px] w-[18px]" />
      )}
    </button>
  );
}
