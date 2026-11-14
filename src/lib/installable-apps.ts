import { NAVIGATE_TESTFLIGHT_URL } from "@/lib/navigate-testflight";

export type InstallableApp = {
  slug: string;
  name: string;
  description: string;
  logo: string;
  href: string;
  installPath: string;
  badge: "Beta" | "Download";
  platform: string;
};

/** Apps with a public download or beta. Web-only products stay off this list. */
export const installableApps: InstallableApp[] = [
  {
    slug: "navigate",
    name: "NavigateMyDay",
    description:
      "Your calendar stops and go-to places, ready for one-tap turn-by-turn directions. Includes today's calendar stop extractor, pinned clinic locations, delta-synced team location groups, and Apple Maps or Google Maps handoff.",
    logo: "/navigate/app-icon.png",
    href: NAVIGATE_TESTFLIGHT_URL,
    installPath: "/apps/navigate/install",
    badge: "Beta",
    platform: "iOS 17+",
  },
];
