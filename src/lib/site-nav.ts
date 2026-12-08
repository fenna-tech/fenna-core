/** Shared by the header and footer. */
export const PRODUCTS = [
  {
    key: "upload",
    name: "Upload Portal",
    summary: "Private upload links that save straight to your OneDrive",
    href: "/apps/upload",
    privacy: "/apps/upload/privacy",
    terms: "/apps/upload/terms",
  },
  {
    key: "navigate",
    name: "NavigateMyDay",
    summary: "Today’s calendar stops, one tap from directions",
    href: "/apps/navigate",
    privacy: "/apps/navigate/privacy",
    terms: "/apps/navigate/terms",
  },
  {
    key: "kineo",
    name: "kineō",
    summary: "Notes and invoicing for physiotherapists",
    href: "/apps/kineo",
    privacy: "/apps/kineo/privacy",
    terms: "/apps/kineo/terms",
  },
] as const;

/**
 * The About page ships in MAR-147. Until it exists, the header and footer
 * leave the link out instead of pointing at a 404. Flip this when /about lands.
 */
export const ABOUT_PAGE_LIVE = false;

export const CONTACT_EMAIL = "support@fenna.tech";

export const COMPANY_LINE =
  "fenna.tech is a trade name of M2 Investments Corporation, a British Columbia company.";
