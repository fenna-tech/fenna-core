/**
 * What each app runs on, in one place. Home, /apps/kineo, /apps/install
 * and the NavigateMyDay pages read from here, so the facts can't drift apart.
 */
export const PLATFORMS = {
  kineo: {
    status: "Beta · Not in app stores yet",
    /** Full sentence for body copy. */
    sentence:
      "It runs on Mac, Windows and Linux, with a public beta on iPhone. Android is coming soon.",
    /** Compact line for cards and captions. */
    short: "Mac · Windows · Linux · iPhone beta · Android coming soon",
    desktop: "Mac, Windows or Linux",
    android: "Not available yet.",
  },
  navigate: {
    status: "Pre-order on the App Store · Out January 1",
    short: "iPhone · iOS 16 or later",
  },
} as const;
