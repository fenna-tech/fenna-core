import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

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
  themeColor: "#F4F1EA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        {children}
      </body>
    </html>
  );
}
