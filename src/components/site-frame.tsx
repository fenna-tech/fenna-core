import { SiteHeader, type NavKey, type SubPage } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

/** Page background per palette, for the browser's own chrome. Keep in step with globals.css. */
const THEME_COLOUR: Record<NavKey, string> = {
  home: "#213e2a",
  upload: "#2b2a27",
  navigate: "#361e14",
  kineo: "#172a1d",
  install: "#21201e",
  about: "#3d3c38",
};

/** The shared page frame: navigation column, hairline, content column and footer. */
export function SiteFrame({
  active,
  sub,
  children,
}: {
  active: NavKey;
  sub?: SubPage;
  children: React.ReactNode;
}) {
  return (
    <div data-palette={active} className="min-h-screen lg:grid lg:grid-cols-12">
      <meta name="theme-color" content={THEME_COLOUR[active]} />
      <a
        href="#main-content"
        className="absolute top-2 left-2 z-30 -translate-y-20 rounded-full bg-pill-hover px-5 py-3 focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader active={active} sub={sub} />
      <div className="px-5 lg:col-span-9 lg:px-4">
        <main id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
