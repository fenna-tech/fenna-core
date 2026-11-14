"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Mounted at the root so the marketing pages get a theme context too. The docs
 * routes render their own provider from nextra-theme-docs; both are configured
 * with the same attribute and storage key so the two stay in sync.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      storageKey="theme"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
