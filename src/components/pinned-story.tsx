"use client";

import { Children, useEffect, useRef, useState } from "react";

/** How far through its screen of scrolling an item starts to dissolve, and where it's gone. */
const FADE_FROM = 0.15;
const FADE_TO = 0.6;

/**
 * Pins its children to the screen one at a time and cross-fades between them on scroll.
 * Small or short screens and reduced motion get plain stacked sections (see globals.css).
 */
export function PinnedStory({ children }: { children: React.ReactNode }) {
  const items = Children.toArray(children);
  const ref = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 1024px) and (min-height: 800px) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setPinned(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const story = ref.current;
    if (!pinned || !story) return;
    const elements = [...story.querySelectorAll<HTMLElement>("[data-story-item]")];
    const onScroll = () => {
      const screens = -story.getBoundingClientRect().top / window.innerHeight;
      setActive(Math.min(items.length - 1, Math.max(0, Math.round(screens))));
      elements.forEach((el, i) => {
        const fade = (screens - i - FADE_FROM) / (FADE_TO - FADE_FROM);
        el.style.setProperty("--fade", String(Math.min(1, Math.max(0, fade))));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      elements.forEach((el) => el.style.removeProperty("--fade"));
    };
  }, [pinned, items.length]);

  /** Tabbing into a hidden item scrolls to it, so keyboard focus is never invisible. */
  const reveal = (index: number) => {
    if (!pinned || index === active || !ref.current) return;
    const top = ref.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + index * window.innerHeight });
  };

  return (
    <div
      ref={ref}
      data-pinned={pinned || undefined}
      style={{ "--story-count": items.length } as React.CSSProperties}
    >
      <div data-story-stage>
        {items.map((item, i) => (
          <div
            key={i}
            data-story-item
            data-active={i === active || undefined}
            onFocus={() => reveal(i)}
            className={i > 0 ? "mt-30 lg:mt-50" : undefined}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
