import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine } from "lucide-react";
import { KineoDownloadButton } from "@/components/kineo-download";
import { PageTitle, Pill, RuledList, Section, TEXT_LINK, type ListItem } from "@/components/page-parts";
import { SiteFrame } from "@/components/site-frame";
import { TestFlightQrToggle } from "@/components/testflight-qr-toggle";
import { KINEO_DOWNLOADS, MAC_REQUIREMENT } from "@/lib/kineo-downloads";
import { NAVIGATE_APP_STORE_URL } from "@/lib/navigate-app-store";
import { NAVIGATE_TESTFLIGHT_URL } from "@/lib/navigate-testflight";
import { PLATFORMS } from "@/lib/platforms";
import { getQrSvgData } from "@/lib/qr-svg";

const description =
  "Download kineō, or pre-order NavigateMyDay on the App Store. The Upload Portal runs in your browser.";

export const metadata: Metadata = {
  title: "Downloads and betas",
  description,
  openGraph: {
    title: "Downloads and betas · fenna.tech",
    description,
    url: "https://fenna.tech/apps/install",
  },
};

function Download({ os, href }: { os: string; href: string }) {
  return (
    <Pill href={href} icon={ArrowDownToLine} aria-label={`Download kineō for ${os}`}>
      Download
    </Pill>
  );
}

/** Every kineō platform. A row without an action isn't available yet. */
const KINEO: ListItem[] = [
  {
    term: "Mac",
    body: `${MAC_REQUIREMENT}.`,
    action: <Download os="Mac" href={KINEO_DOWNLOADS.mac} />,
  },
  {
    term: "Windows",
    body: "Installer for 64-bit Windows.",
    action: <Download os="Windows" href={KINEO_DOWNLOADS.windows} />,
  },
  {
    term: "Linux",
    body: "AppImage for 64-bit Linux.",
    action: <Download os="Linux" href={KINEO_DOWNLOADS.linux} />,
  },
  {
    term: "iPhone",
    body: "Public beta through TestFlight.",
    action: (
      <Pill href={KINEO_DOWNLOADS.iphone} aria-label="Join the beta of kineō for iPhone">
        Join the beta
      </Pill>
    ),
  },
  { term: "Android", body: PLATFORMS.kineo.android },
];

const NAVIGATE: ListItem[] = [
  {
    term: "App Store",
    body: "Out January 1, 2027. Pre-order now and it downloads to your iPhone on launch day.",
    action: <Pill href={NAVIGATE_APP_STORE_URL}>Pre-order on the App Store</Pill>,
  },
  {
    term: "TestFlight beta",
    body: "Want it before then? The beta is free, on iPhone with iOS 16 or later.",
    action: (
      <>
        <Pill href={NAVIGATE_TESTFLIGHT_URL} aria-label="Join the beta of NavigateMyDay">
          Join the beta
        </Pill>
        <TestFlightQrToggle url={NAVIGATE_TESTFLIGHT_URL} qr={getQrSvgData(NAVIGATE_TESTFLIGHT_URL)} />
      </>
    ),
  },
];

const UPLOAD: ListItem[] = [
  {
    term: "In your browser",
    body: "There’s nothing to install. People open it in any browser from a private, single-use link that your staff send them. Each portal is set up for one organization, so there’s no public sign-up.",
  },
];

function About({ name, links }: { name: string; links: { href: string; label: string }[] }) {
  const [about, ...rest] = links;
  return (
    <>
      <Pill href={about.href}>About {name}</Pill>
      <ul className="mt-3 mb-4">
        {rest.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={`inline-flex min-h-11 items-center lg:min-h-9 ${TEXT_LINK}`}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function InstallPage() {
  return (
    <SiteFrame active="install">
      <PageTitle lines={["Downloads and betas"]}>
        <div className="lg:col-span-3">
          <KineoDownloadButton />
        </div>
        <p className="max-w-[60ch] text-ink-soft lg:col-span-6">
          Download kineō, or pre-order NavigateMyDay on the App Store. The Upload Portal runs in your
          browser, so there’s nothing to install for it.
        </p>
      </PageTitle>

      <Section
        id="kineo"
        lines={["kineō"]}
        plain
        action={
          <About
            name="kineō"
            links={[
              { href: "/apps/kineo", label: "About" },
              { href: "/apps/kineo/privacy", label: "Privacy policy" },
            ]}
          />
        }
      >
        <RuledList items={KINEO} />
      </Section>

      <Section
        id="navigate"
        lines={["NavigateMyDay"]}
        plain
        action={
          <About
            name="NavigateMyDay"
            links={[
              { href: "/apps/navigate", label: "About" },
              { href: "/apps/navigate/docs", label: "Setup guide" },
              { href: "/apps/navigate/privacy", label: "Privacy policy" },
            ]}
          />
        }
      >
        <RuledList items={NAVIGATE} />
      </Section>

      <Section
        id="upload"
        lines={["Upload Portal"]}
        plain
        action={
          <About
            name="Upload Portal"
            links={[
              { href: "/apps/upload", label: "About" },
              { href: "/apps/upload/privacy", label: "Privacy policy" },
            ]}
          />
        }
      >
        <RuledList items={UPLOAD} />
      </Section>
    </SiteFrame>
  );
}
