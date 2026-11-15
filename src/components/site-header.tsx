"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, UploadCloud, X } from "lucide-react";
import { LogoTile } from "@/components/logo";
import { NavigateIcon } from "@/components/navigate-logo";
import { ThemeToggle } from "@/components/theme-toggle";

export interface SiteHeaderProps {
  active?: "home" | "apps" | "upload" | "navigate" | "organizations" | "install";
}

const MOBILE_NAV_ITEMS = [
  { key: "home", label: "Overview", href: "/" },
  { key: "apps", label: "All Products", href: "/apps" },
  { key: "upload", label: "Secure Upload Portal", href: "/apps/upload" },
  { key: "navigate", label: "NavigateMyDay", href: "/apps/navigate" },
  {
    key: "organizations",
    label: "For Clinics",
    href: "/apps/upload/docs/for-organizations",
  },
  { key: "install", label: "Install", href: "/apps/install" },
] as const;

const PRODUCT_MENU_ITEMS = [
  {
    key: "upload",
    title: "Secure Upload Portal",
    summary: "Single-use intake links straight to clinic cloud storage",
    href: "/apps/upload",
  },
  {
    key: "navigate",
    title: "NavigateMyDay",
    summary: "One-tap calendar routing for mobile care teams",
    href: "/apps/navigate",
  },
] as const;

export function SiteHeader({ active }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsContainerRef = useRef<HTMLDivElement>(null);
  const productsButtonRef = useRef<HTMLButtonElement>(null);

  const isProductsActive =
    active === "apps" || active === "upload" || active === "navigate";

  // Close menus on Escape key per WCAG 2.1 / ARIA pattern
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (productsOpen) {
        setProductsOpen(false);
        productsButtonRef.current?.focus();
      }
      if (mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, productsOpen]);

  // Close Products dropdown on click outside
  useEffect(() => {
    if (!productsOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        productsContainerRef.current &&
        !productsContainerRef.current.contains(e.target as Node)
      ) {
        setProductsOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [productsOpen]);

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
          <Link
            href="/"
            aria-current={active === "home" ? "page" : undefined}
            className={`rounded-full px-3.5 py-1.5 transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] ${
              active === "home"
                ? "bg-[var(--color-bg-subtle)] font-medium text-[var(--color-text-primary)]"
                : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)]/70 hover:text-[var(--color-text-primary)]"
            }`}
          >
            Overview
          </Link>

          {/* Products Dropdown */}
          <div ref={productsContainerRef} className="relative">
            <button
              ref={productsButtonRef}
              type="button"
              onClick={() => setProductsOpen((prev) => !prev)}
              aria-expanded={productsOpen}
              aria-controls="products-menu"
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] ${
                isProductsActive || productsOpen
                  ? "bg-[var(--color-bg-subtle)] font-medium text-[var(--color-text-primary)]"
                  : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)]/70 hover:text-[var(--color-text-primary)]"
              }`}
            >
              <span>Products</span>
              <ChevronDown
                className={`h-3.5 w-3.5 motion-safe:transition-transform motion-safe:duration-150 ${
                  productsOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {productsOpen && (
              <div
                id="products-menu"
                className="absolute top-full left-0 z-50 mt-2 w-80 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-2 shadow-lg"
              >
                <div className="flex flex-col gap-1">
                  {PRODUCT_MENU_ITEMS.map((item) => {
                    const isItemActive = active === item.key;
                    return (
                      <Link
                        key={item.key}
                        href={item.href}
                        onClick={() => setProductsOpen(false)}
                        aria-current={isItemActive ? "page" : undefined}
                        className={`flex items-start gap-3 rounded-xl p-2.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] ${
                          isItemActive
                            ? "bg-[var(--color-bg-subtle)]"
                            : "hover:bg-[var(--color-bg-subtle)]/75"
                        }`}
                      >
                        {item.key === "upload" ? (
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[22%] bg-[var(--color-accent-subtle)] text-[var(--color-accent-text)] shadow-xs outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10">
                            <UploadCloud className="h-4.5 w-4.5" aria-hidden="true" />
                          </span>
                        ) : (
                          <NavigateIcon size={36} />
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-[var(--color-text-primary)]">
                            {item.title}
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-[var(--color-text-secondary)]">
                            {item.summary}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
                <div className="mt-1.5 border-t border-[var(--color-border-subtle)] pt-1.5">
                  <Link
                    href="/apps"
                    onClick={() => setProductsOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                  >
                    <span>View all products</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/apps/upload/docs/for-organizations"
            aria-current={active === "organizations" ? "page" : undefined}
            className={`rounded-full px-3.5 py-1.5 transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] ${
              active === "organizations"
                ? "bg-[var(--color-bg-subtle)] font-medium text-[var(--color-text-primary)]"
                : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)]/70 hover:text-[var(--color-text-primary)]"
            }`}
          >
            For Clinics
          </Link>

          <Link
            href="/apps/install"
            aria-current={active === "install" ? "page" : undefined}
            className={`rounded-full px-3.5 py-1.5 transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96] ${
              active === "install"
                ? "bg-[var(--color-bg-subtle)] font-medium text-[var(--color-text-primary)]"
                : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)]/70 hover:text-[var(--color-text-primary)]"
            }`}
          >
            Install
          </Link>
        </nav>

        {/* Desktop Right Action Cluster */}
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Link
            href="/apps/install"
            className="inline-flex min-h-9 items-center rounded-full bg-[var(--color-cta-primary-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--color-cta-primary-text)] transition-[background-color,transform] duration-150 hover:bg-[var(--color-cta-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] motion-safe:active:scale-[0.96]"
          >
            Install apps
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
            {MOBILE_NAV_ITEMS.map((item) => {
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
