import type { Metadata } from "next";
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
    "Simple, practical software for people whose job is caring for others.",
  metadataBase: new URL("https://fenna.tech"),
  openGraph: {
    title: "fenna.tech",
    description:
      "Simple, practical software for people whose job is caring for others.",
    url: "https://fenna.tech",
    siteName: "fenna.tech",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
      </body>
    </html>
  );
}
