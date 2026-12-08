"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { LogoTile } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { ABOUT_PAGE_LIVE, PRODUCTS } from "@/lib/site-nav";

export interface SiteHeaderProps {
  active?:
    | "home"
    | "apps"
    | "upload"
    | "navigate"
    | "kineo"
    | "organizations"
    | "install"
    | "about";
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-page)]";

const PILL = `relative inline-flex min-h-11 items-center gap-1 rounded-full px-3.5 text-[15px] font-medium transition-[background-color,color] duration-150 ${FOCUS_RING}`;

function pillState(current: boolean) {
  return current
    ? "bg-[var(--color-bg-subtle)] text-[var(--color-text-primary)]"
    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)]";
}

/** 2px accent bar under the current link, so the current page isn't shown by colour alone. */
function CurrentBar() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-[var(--color-accent-solid)]"
    />
  );
}

export function SiteHeader({ active }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsContainerRef = useRef<HTMLDivElement>(null);
  const productsButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLElement>(null);

  const onProductPage = PRODUCTS.some((p) => p.key === active);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (productsOpen) {
        setProductsOpen(false);
        productsButtonRef.current?.focus();
      }
      if (mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, productsOpen]);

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

  // Move focus into the phone menu when it opens.
  useEffect(() => {
    if (mobileOpen) mobilePanelRef.current?.querySelector<HTMLElement>("a")?.focus();
  }, [mobileOpen]);

  const mobileRow = (key: string, label: string, href: string) => {
    const current = active === key;
    return (
      <li key={key}>
        <Link
          href={href}
          onClick={() => setMobileOpen(false)}
          aria-current={current ? "page" : undefined}
          className={`relative flex min-h-12 items-center rounded-xl px-3 text-base transition-[background-color,color] duration-150 ${FOCUS_RING} ${
            current
              ? "bg-[var(--color-bg-subtle)] text-[var(--color-text-primary)]"
              : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)]"
          }`}
        >
          {current && (
            <span
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-0 w-[3px] rounded-full bg-[var(--color-accent-solid)]"
            />
          )}
          {label}
        </Link>
      </li>
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-page)]/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--color-bg-surface)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--color-text-primary)] focus:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--color-border-focus)]"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 pr-4 pl-6 md:px-10">
        <Link
          href="/"
          className={`flex items-center gap-2.5 rounded-lg py-1 ${FOCUS_RING}`}
          aria-label="fenna.tech home"
        >
          <LogoTile />
          <span className="text-sm font-semibold tracking-tight text-[var(--color-text-primary)]">
            fenna.tech
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          <div ref={productsContainerRef} className="relative">
            <button
              ref={productsButtonRef}
              type="button"
              onClick={() => setProductsOpen((prev) => !prev)}
              aria-expanded={productsOpen}
              aria-controls="products-menu"
              className={`${PILL} ${pillState(onProductPage || productsOpen)}`}
            >
              Products
              <ChevronDown
                className={`h-4 w-4 motion-safe:transition-transform motion-safe:duration-150 ${
                  productsOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
              {onProductPage && <CurrentBar />}
            </button>

            {productsOpen && (
              <div
                id="products-menu"
                className="absolute top-full left-0 z-50 mt-2 w-80 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-2 shadow-[var(--shadow-raised)]"
              >
                <ul className="flex flex-col gap-0.5">
                  {PRODUCTS.map((item) => {
                    const current = active === item.key;
                    return (
                      <li key={item.key}>
                        <Link
                          href={item.href}
                          onClick={() => setProductsOpen(false)}
                          aria-current={current ? "page" : undefined}
                          className={`block rounded-xl px-3 py-2.5 transition-colors duration-150 ${FOCUS_RING} ${
                            current
                              ? "bg-[var(--color-bg-subtle)]"
                              : "hover:bg-[var(--color-bg-subtle)]"
                          }`}
                        >
                          <span className="block text-[15px] font-medium text-[var(--color-text-primary)]">
                            {item.name}
                          </span>
                          <span className="mt-0.5 block text-sm leading-snug text-[var(--color-text-secondary)]">
                            {item.summary}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          <Link
            href="/apps/install"
            aria-current={active === "install" ? "page" : undefined}
            className={`${PILL} ${pillState(active === "install")}`}
          >
            Install
            {active === "install" && <CurrentBar />}
          </Link>

          {ABOUT_PAGE_LIVE && (
            <Link
              href="/about"
              aria-current={active === "about" ? "page" : undefined}
              className={`${PILL} ${pillState(active === "about")}`}
            >
              About
              {active === "about" && <CurrentBar />}
            </Link>
          )}
        </nav>

        <div className="hidden md:flex">
          <ThemeToggle />
        </div>

        <div className="flex items-center md:hidden">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text-secondary)] transition-[background-color,color] duration-150 hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)] [-webkit-tap-highlight-color:transparent] ${FOCUS_RING}`}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          ref={mobilePanelRef}
          id="mobile-nav-panel"
          aria-label="Main"
          className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-page)] px-4 pt-4 pb-6 md:hidden"
        >
          <p className="px-3 py-1 text-xs text-[var(--color-text-muted)]">Products</p>
          <ul className="flex flex-col gap-1">
            {PRODUCTS.map((p) => mobileRow(p.key, p.name, p.href))}
          </ul>
          <hr className="my-2 border-[var(--color-border-subtle)]" />
          <ul className="flex flex-col gap-1">
            {mobileRow("install", "Install", "/apps/install")}
            {ABOUT_PAGE_LIVE && mobileRow("about", "About", "/about")}
          </ul>
        </nav>
      )}
    </header>
  );
}
