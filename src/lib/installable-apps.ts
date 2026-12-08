import { NAVIGATE_TESTFLIGHT_URL } from "@/lib/navigate-testflight";
import { PLATFORMS } from "@/lib/platforms";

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
      "Your calendar stops and go-to places, ready for one-tap turn-by-turn directions. It picks out today's stops from your calendar, keeps your pinned clinic locations and shared team location groups, and hands off to Apple Maps or Google Maps.",
    logo: "/navigate/app-icon.png",
    href: NAVIGATE_TESTFLIGHT_URL,
    installPath: "/apps/navigate/install",
    badge: "Beta",
    platform: PLATFORMS.navigate.short,
  },
];
