import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

const ROOT = resolve(__dirname, "..");
const read = (p: string) => readFileSync(resolve(ROOT, p), "utf8");
const exists = (p: string) => existsSync(resolve(ROOT, p));

/** Render a page's default export (sync or async server component) to HTML. */
async function render(file: string): Promise<string> {
  const mod = await import(/* @vite-ignore */ resolve(ROOT, file));
  const out = await (mod.default as () => unknown)();
  return renderToStaticMarkup(out as any);
}
/** Plain visible text: strip tags, decode the few entities React emits, collapse whitespace. */
const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
const hrefs = (html: string) => [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]);

const HUB = "src/app/apps/install/page.tsx";
const PAGES = {
  overview: "src/app/apps/kineo/page.tsx",
  privacy: "src/app/apps/kineo/privacy/page.tsx",
  terms: "src/app/apps/kineo/terms/page.tsx",
};

// Headings copied verbatim from the source documents (getkineo.work).
const PRIVACY_HEADINGS = [
  "Who we are", "What we collect", "Patient information", "Where your data is stored",
  "Who we share it with", "How long we keep it", "Your rights", "Security",
  "Children", "Changes to this policy", "Contact",
];
const TERMS_HEADINGS = [
  "Agreement", "The service", "Your account", "Your responsibilities",
  "Patient data and professional obligations", "Fees", "Beta software",
  "Intellectual property", "Disclaimers", "Limitation of liability",
  "Ending your account", "Changes", "Governing law", "Contact",
];

describe("kineo routes exist", () => {
  for (const [name, file] of Object.entries(PAGES)) {
    it(`${name} page file exists with a default export`, async () => {
      expect(exists(file)).toBe(true);
      const mod = await import(/* @vite-ignore */ resolve(ROOT, file));
      expect(typeof mod.default).toBe("function");
    });
  }
});

describe("overview page (/apps/kineo)", () => {
  it("has the right title metadata", async () => {
    const mod = await import(/* @vite-ignore */ resolve(ROOT, PAGES.overview));
    const title = mod.metadata?.title;
    const flat = typeof title === "string" ? title : (title?.absolute ?? title?.default ?? "");
    expect(flat).toBe("kineō · fenna.tech");
  });

  it("renders hero, sections, audience, privacy, platforms, beta", async () => {
    const t = text(await render(PAGES.overview));
    expect(t).toContain("Less paperwork, more patients");
    for (const s of ["Visit notes", "Invoicing", "Works offline"]) expect(t).toContain(s);
    expect(t).toContain("Built for solo clinicians in BC");
    expect(t.toLowerCase()).toContain("privacy");
    for (const p of ["Mac", "Windows", "iPhone", "Android"]) expect(t).toContain(p);
    expect(t.toLowerCase()).toContain("beta");
    expect(t).toContain("Download kineō");
  });

  it("speaks to clinicians in general, with physiotherapists as one example", async () => {
    const mod = await import(/* @vite-ignore */ resolve(ROOT, PAGES.overview));
    expect(JSON.stringify(mod.metadata)).not.toMatch(/physio/i);
    expect(text(await render(PAGES.overview)).match(/physio\w*/gi)).toEqual(["physiotherapists"]);
  });

  it("has one primary action: Download", async () => {
    const html = await render(PAGES.overview);
    expect(hrefs(html).filter((h) => h === "/apps/install#kineo")).toHaveLength(1);
    expect(text(html)).not.toContain("Join the beta");
  });

  it("links: support mailto, privacy, terms", async () => {
    const links = hrefs(await render(PAGES.overview));
    expect(links.some((h) => h.startsWith("mailto:support@fenna.tech"))).toBe(true);
    expect(links).toContain("/apps/kineo/privacy");
    expect(links).toContain("/apps/kineo/terms");
  });
});

describe.each([
  ["privacy", PAGES.privacy, PRIVACY_HEADINGS, "Privacy policy", "/apps/kineo/terms", "December 23, 2026"],
  ["terms", PAGES.terms, TERMS_HEADINGS, "Terms of use", "/apps/kineo/privacy", "December 23, 2026"],
] as const)("%s page", (_n, file, headings, h1, crossLink, updated) => {
  it("renders title, date and every section heading", async () => {
    const t = text(await render(file));
    expect(t).toContain(h1);
    expect(t).toContain(`Last updated ${updated}`);
    for (const h of headings) expect(t).toContain(h);
  });
  it("mentions support@fenna.tech and cross-links the sibling doc", async () => {
    const html = await render(file);
    expect(text(html)).toContain("support@fenna.tech");
    expect(hrefs(html)).toContain(crossLink);
  });
  it("uses LegalDoc with product=\"kineo\"", () => {
    const src = read(file);
    expect(src).toMatch(/LegalDoc/);
    expect(src).toMatch(/product=["{]+\s*["']?kineo/);
  });
});

describe("key legal content", () => {
  it("privacy: 90-day deletion", async () => {
    expect(text(await render(PAGES.privacy))).toMatch(/90 days/);
  });
  it("terms: CAD $100 liability cap and 90-day deletion", async () => {
    const t = text(await render(PAGES.terms));
    expect(t).toContain("CAD $100");
    expect(t).toMatch(/90 days/);
  });
});

describe("site frame on product and legal pages", () => {
  it.each(["upload", "navigate", "kineo"])("%s pages link to overview, privacy and terms", async (key) => {
    for (const sub of ["", "/privacy", "/terms"]) {
      const links = hrefs(await render(`src/app/apps/${key}${sub}/page.tsx`));
      for (const h of [`/apps/${key}`, `/apps/${key}/privacy`, `/apps/${key}/terms`]) expect(links).toContain(h);
    }
  });
  it("numbers the list at the top of the home page in the menu's order", async () => {
    const list = (await render("src/app/page.tsx")).match(/<ol.*?<\/ol>/s)?.[0] ?? "";
    expect(hrefs(list)).toEqual(["/apps/navigate", "/apps/kineo", "/apps/upload"]);
  });
  it("lists NavigateMyDay, kineō, then Upload Portal in both menus", async () => {
    const menus = (await render("src/app/page.tsx")).match(/<nav aria-label="Main".*?<\/nav>/gs) ?? [];
    expect(menus).toHaveLength(2);
    for (const menu of menus)
      expect(hrefs(menu)).toEqual(["/", "/apps/navigate", "/apps/kineo", "/apps/upload", "/apps/install", "/about"]);
  });
  it("marks the current page in the nav", async () => {
    expect(await render(PAGES.terms)).toMatch(/aria-current="page"[^>]*href="\/apps\/kineo\/terms"/);
  });
});

describe("site integration", () => {
  it("/apps redirects to the home page's product list", () => {
    expect(read("next.config.mjs")).toMatch(/source: "\/apps",\s*destination: "\/#products"/);
  });
  it("homepage lists the products from site-nav, including /apps/kineo", () => {
    expect(read("src/app/page.tsx")).toContain("PRODUCTS.map");
    expect(read("src/lib/site-nav.ts")).toContain('href: "/apps/kineo"');
  });
  it("header product nav includes Kineo", () => {
    // Header and footer links come from src/lib/site-nav.ts.
    const src = read("src/components/site-header.tsx") + read("src/lib/site-nav.ts");
    expect(src).toContain("PRODUCTS");
    expect(src).toContain("/apps/kineo");
    expect(src).toMatch(/kine[oō]/i);
  });
  it("footer links to kineo privacy and terms", () => {
    const src = read("src/components/site-footer.tsx") + read("src/lib/site-nav.ts");
    expect(src).toContain("p.privacy");
    expect(src).toContain("/apps/kineo/privacy");
    expect(src).toContain("/apps/kineo/terms");
  });
});

describe("redirects", () => {
  it("/apps/kineo/tos -> /apps/kineo/terms (permanent)", async () => {
    const cfg = (await import(/* @vite-ignore */ resolve(ROOT, "next.config.mjs"))).default;
    const redirects = await cfg.redirects();
    const r = redirects.find((x: any) => x.source === "/apps/kineo/tos");
    expect(r).toBeTruthy();
    expect(r.destination).toBe("/apps/kineo/terms");
    expect(r.permanent).toBe(true);
  });
});

describe("no regressions", () => {
  it("existing routes and nav entries are intact", () => {
    for (const p of [
      "src/app/apps/navigate/page.tsx", "src/app/apps/navigate/privacy/page.tsx",
      "src/app/apps/navigate/terms/page.tsx", "src/app/apps/upload/page.tsx",
      "src/app/apps/upload/privacy/page.tsx", "src/app/apps/upload/terms/page.tsx",
    ]) expect(exists(p), p).toBe(true);
    const footer = read("src/components/site-footer.tsx") + read("src/lib/site-nav.ts");
    for (const l of ["/apps/navigate/privacy", "/apps/navigate/terms", "/apps/upload/privacy", "/apps/upload/terms"]) {
      expect(footer).toContain(l);
    }
  });
  it("existing navigate redirects remain", async () => {
    const cfg = (await import(/* @vite-ignore */ resolve(ROOT, "next.config.mjs"))).default;
    const r = (await cfg.redirects()).find((x: any) => x.source === "/apps/navigate/tos");
    expect(r?.destination).toBe("/apps/navigate/terms");
  });
});

// ---- Overview privacy bullets + source fidelity ----
/** Normalize for comparison: curly -> straight quotes, drop markdown/whitespace so inline markup and line breaks don't matter. */
const norm = (s: string) =>
  s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, "");

describe("overview privacy bullets", () => {
  const BULLETS = [
    "Your notes and invoices are stored on your own devices first and sync over an encrypted connection.",
    "Every record is locked to your account, so no one else using kineō can see your patients' information.",
    "Sign-in is handled by Clerk, which only holds your login details; patient information never goes to Clerk.",
    "kineō never submits insurance claims or sends patient records anywhere for you.",
  ];
  for (const b of BULLETS) {
    it(`renders: ${b.slice(0, 40)}...`, async () => {
      expect(norm(text(await render(PAGES.overview)))).toContain(norm(b));
    });
  }
});

describe("legal text fidelity to source markdown", () => {
  /** Source markdown -> list of plain-text lines (headings, bullets, paragraphs). */
  const lines = (file: string) =>
    readFileSync(resolve(__dirname, "fixtures/kineo", file), "utf8")
      .split("\n")
      .map((l) =>
        l
          .replace(/^\s*(#+|[-*]|\d+\.)\s+/, "")
          .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
          .replace(/[*_`]/g, "")
          .trim(),
      )
      .filter((l) => l && l !== "Skip to content");

  for (const [name, file, src] of [
    ["privacy", PAGES.privacy, "privacy.md"],
    ["terms", PAGES.terms, "terms.md"],
  ] as const) {
    it(`${name} page contains every source line verbatim`, async () => {
      const rendered = norm(text(await render(file)));
      const missing = lines(src).filter((l) => !rendered.includes(norm(l)));
      expect(missing).toEqual([]);
    });
  }
});

describe("kineo downloads", () => {
  it("overview links to the Install hub", async () => {
    expect(hrefs(await render(PAGES.overview))).toContain("/apps/install#kineo");
  });

  it("Install hub links the pinned v0.1.5 assets and the iPhone public beta", async () => {
    const links = hrefs(await render(HUB));
    for (const f of ["Kineo_0.1.5_universal.dmg", "Kineo_0.1.5_x64-setup.exe", "Kineo_0.1.5_amd64.AppImage"])
      expect(links).toContain(`https://github.com/fenna-tech/kineo/releases/download/v0.1.5/${f}`);
    expect(links).toContain("https://testflight.apple.com/join/dcPAtGS8");
    expect(text(await render(HUB))).toContain("Requires macOS 11 Big Sur or later");
  });

  it("detects the visitor's OS", async () => {
    const { detectOs } = await import("../src/components/kineo-download");
    expect(detectOs("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)")).toBe("mac");
    expect(detectOs("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", 5)).toBe(null); // iPad
    expect(detectOs("Mozilla/5.0 (Windows NT 10.0; Win64; x64)")).toBe("windows");
    expect(detectOs("Mozilla/5.0 (X11; Linux x86_64)")).toBe("linux");
    expect(detectOs("Mozilla/5.0 (Linux; Android 14)")).toBe(null);
    expect(detectOs("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)")).toBe("iphone");
  });
});
