import { Footer, Layout, Navbar } from "nextra-theme-docs";
import { Head } from "nextra/components";
import { getPageMap } from "nextra/page-map";
import "nextra-theme-docs/style.css";
import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { DdaDocsPasswordGate } from "@/components/dda-docs-password-gate";

export const metadata = {
  title: {
    default: "Upload Portal Docs",
    template: "%s · Upload Portal Docs",
  },
  description:
    "Friendly documentation for the secure upload portal — for clinic staff, parents, organizations, and maintainers.",
};

const navbar = (
  <Navbar
    logo={
      <span className="flex items-center gap-2 font-semibold text-forest">
        <LogoMark className="h-5 w-5 shrink-0 text-moss" />
        Upload Portal
        <span className="font-normal opacity-55">Docs</span>
      </span>
    }
    logoLink="/secure-upload-portal/docs"
  >
    <Link
      href="/secure-upload-portal"
      className="text-sm whitespace-nowrap text-ink-soft transition hover:text-forest"
    >
      Overview
    </Link>
    <Link
      href="/"
      className="text-sm whitespace-nowrap text-ink-soft transition hover:text-forest"
    >
      All apps
    </Link>
  </Navbar>
);

const footer = (
  <Footer>
    © {new Date().getFullYear()} fenna.tech ·{" "}
    <a href="mailto:support@fenna.tech">support@fenna.tech</a>
  </Footer>
);

export default async function DocsLayout({ children }) {
  return (
    <>
      <Head
        // Lifted lightness in dark mode keeps links legible on the dark background.
        color={{
          hue: 145,
          saturation: { light: 35, dark: 40 },
          lightness: { light: 32, dark: 66 },
        }}
        backgroundColor={{ light: "#F4F1EA", dark: "#0F1A13" }}
      />
      <Layout
        navbar={navbar}
        pageMap={await getPageMap("/secure-upload-portal/docs")}
        docsRepositoryBase="https://github.com/mfan88/fenna-tech/tree/main/apps/portal"
        footer={footer}
        // This audience is clinic staff and parents, not contributors.
        editLink={null}
        feedback={{ content: null }}
        sidebar={{ defaultMenuCollapseLevel: 2, toggleButton: true }}
        toc={{ title: "On this page" }}
      >
        <DdaDocsPasswordGate>{children}</DdaDocsPasswordGate>
      </Layout>
    </>
  );
}
