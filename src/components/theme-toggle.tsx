"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const BUTTON_CLASS =
  "inline-flex h-10 w-10 min-h-10 min-w-10 items-center justify-center rounded-full text-[var(--color-text-secondary)] " +
  "hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-page)] " +
  "motion-safe:enabled:active:scale-[0.96] transition-[transform,background-color,color] duration-150 ease-out " +
  "[-webkit-tap-highlight-color:transparent]";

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
    return <span className="inline-block h-10 w-10 min-h-10 min-w-10" aria-hidden="true" />;
  }

  const isDark = resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  const handleToggle = () => {
    // Suppress transitions across the DOM during theme swap per better-ui
    const css = document.createElement("style");
    css.appendChild(
      document.createTextNode("*,*::before,*::after{transition:none !important}")
    );
    document.head.appendChild(css);

    setTheme(nextTheme);

    // Force synchronous layout flush
    void document.body.offsetHeight;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        css.remove();
      });
    });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={BUTTON_CLASS}
      aria-label={label}
      title={label}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
