import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "fenna.tech",
    template: "%s · fenna.tech",
  },
  description:
    "Thoughtful software for people who care for people. Built with calm design and practical purpose.",
  metadataBase: new URL("https://fenna.tech"),
  openGraph: {
    title: "fenna.tech",
    description:
      "Thoughtful software for people who care for people. Built with calm design and practical purpose.",
    url: "https://fenna.tech",
    siteName: "fenna.tech",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#131311" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}
    >
      {/*
        Kept free of layout/colour utilities: the Nextra docs theme manages its
        own full-height chrome under this same root layout.
      */}
      <body className="min-h-full">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
