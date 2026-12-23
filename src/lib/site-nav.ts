/** Shared by the header and footer. `docs` is an extra page listed under the product in the nav. */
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
    docs: "/apps/navigate/docs",
    privacy: "/apps/navigate/privacy",
    terms: "/apps/navigate/terms",
  },
  {
    key: "kineo",
    name: "kineō",
    summary: "Notes and invoicing for clinicians",
    href: "/apps/kineo",
    privacy: "/apps/kineo/privacy",
    terms: "/apps/kineo/terms",
  },
] as const;

/** The menu and the list at the top of the home page use this order. Everywhere else uses the order above. */
const MENU_ORDER = ["navigate", "kineo", "upload"];
export const MENU_PRODUCTS = [...PRODUCTS].sort(
  (a, b) => MENU_ORDER.indexOf(a.key) - MENU_ORDER.indexOf(b.key),
);

export const CONTACT_EMAIL = "support@fenna.tech";

export const COMPANY_LINE =
  "fenna.tech is a trade name of M2 Investments Corporation, a British Columbia company.";
