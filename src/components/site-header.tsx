"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { LogoTile } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export interface SiteHeaderProps {
  active?: "home" | "apps" | "upload" | "navigate" | "install";
}

const NAV_ITEMS = [
  { key: "home", label: "Overview", href: "/" },
  { key: "apps", label: "Products", href: "/apps" },
  { key: "upload", label: "Upload Portal", href: "/apps/upload" },
  { key: "navigate", label: "NavigateMyDay", href: "/apps/navigate/docs" },
  { key: "install", label: "Install", href: "/apps/install" },
] as const;

export function SiteHeader({ active }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile navigation on Escape key per WCAG 2.1 / ARIA pattern
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-page)]/90 backdrop-blur-md">
      {/* WCAG 2.4.1 Bypass Blocks: First focusable element in DOM */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--color-bg-surface)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--color-text-primary)] focus:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--color-border-focus)]"
      >
        Skip to content
      </a>

      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-3 md:px-10">
        {/* Brand Lockup: ALWAYS links to / on every route and viewport */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          aria-label="fenna.tech home"
        >
          <LogoTile />
          <span className="text-sm font-semibold tracking-tight text-[var(--color-text-primary)]">
            fenna.tech
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 text-sm md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.key;
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-3.5 py-1.5 transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] ${
                  isActive
                    ? "bg-[var(--color-bg-subtle)] font-medium text-[var(--color-text-primary)]"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)]/70 hover:text-[var(--color-text-primary)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Action Cluster */}
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Link
            href="/apps"
            className="inline-flex min-h-9 items-center rounded-full bg-[var(--color-cta-primary-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--color-cta-primary-text)] transition-[background-color,transform] duration-150 hover:bg-[var(--color-cta-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
          >
            Explore suite
          </Link>
        </div>

        {/* Mobile Action Controls: ThemeToggle + Mobile Menu Button */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-11 w-11 min-h-11 min-w-11 items-center justify-center rounded-full text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:enabled:active:scale-[0.96] transition-[transform,background-color,color] duration-150 [-webkit-tap-highlight-color:transparent]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel (Reachable down to 320px) */}
      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile primary navigation"
          className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-page)]/95 px-6 py-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.key;
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-sm transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] ${
                      isActive
                        ? "bg-[var(--color-bg-subtle)] font-medium text-[var(--color-text-primary)]"
                        : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--color-text-primary)]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
