import { Footer, Layout, Navbar } from "nextra-theme-docs";
import { Head } from "nextra/components";
import { getPageMap } from "nextra/page-map";
import "nextra-theme-docs/style.css";
import { LogoMark } from "@/components/logo";

export const metadata = {
  title: {
    default: "DDAGMA Docs",
    template: "%s · DDAGMA Docs",
  },
  description:
    "Friendly documentation for the DDAGMA Upload Portal — for clinic staff, parents, and maintainers.",
};

const navbar = (
  <Navbar
    logo={
      <span
        style={{ display: "flex", alignItems: "center", gap: 9, fontWeight: 600 }}
      >
        <LogoMark
          style={{ width: 22, height: 22, color: "#5f8f6b", flexShrink: 0 }}
        />
        <span>DDAGMA</span>
        <span style={{ opacity: 0.55, fontWeight: 400 }}>Docs</span>
      </span>
    }
    logoLink="/dda/docs"
    projectLink="https://fenna.tech"
  />
);

const footer = (
  <Footer>
    © {new Date().getFullYear()} fenna.tech · Built for the Developmental
    Disabilities Association
  </Footer>
);

export default async function DocsLayout({ children }) {
  return (
    <>
      <Head />
      <Layout
        navbar={navbar}
        pageMap={await getPageMap("/dda/docs")}
        docsRepositoryBase="https://github.com/fenna-tech/fenna-tech/tree/main/apps/portal/content"
        footer={footer}
        sidebar={{ defaultMenuCollapseLevel: 1, toggleButton: true }}
      >
        {children}
      </Layout>
    </>
  );
}
