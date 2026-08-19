import { NAVIGATE_TESTFLIGHT_URL } from "@/lib/navigate-testflight";

export type InstallableApp = {
  slug: string;
  name: string;
  description: string;
  logo: string;
  href: string;
  badge: "Beta" | "Download";
  platform: string;
};

/** Apps with a public download or beta. Web-only products stay off this list. */
export const installableApps: InstallableApp[] = [
  {
    slug: "navigate",
    name: "NavigateMyDay",
    description:
      "Your calendar stops and go-to places, ready for one-tap directions.",
    logo: "/navigate/app-icon.png",
    href: NAVIGATE_TESTFLIGHT_URL,
    badge: "Beta",
    platform: "iOS",
  },
];
