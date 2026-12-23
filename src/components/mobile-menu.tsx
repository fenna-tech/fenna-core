"use client";

import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

/** Native disclosure, so it opens without JavaScript. The script only closes it. */
export function MobileMenu({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const menu = ref.current;
      if (e.key !== "Escape" || !menu?.open) return;
      menu.open = false;
      menu.querySelector("summary")?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  /** Links to the page you're already on don't navigate, so close the menu on any link. */
  const onClick = (e: React.MouseEvent) => {
    if (ref.current && (e.target as Element).closest("a")) ref.current.open = false;
  };

  return (
    <details ref={ref} className="group">
      <summary
        aria-label="Menu"
        className="grid size-11 cursor-pointer list-none place-items-center"
      >
        <Menu className="size-6 group-open:hidden" strokeWidth={1.5} aria-hidden="true" />
        <X className="hidden size-6 group-open:block" strokeWidth={1.5} aria-hidden="true" />
      </summary>
      <div
        data-bar
        onClick={onClick}
        className="absolute inset-x-0 top-full h-[calc(100dvh-3.5rem)] overflow-y-auto px-5 pt-3 pb-8"
      >
        {children}
      </div>
    </details>
  );
}
