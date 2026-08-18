import Link from "next/link";
import { DdaDocArticle, DdaDocsChrome } from "@/components/dda-docs-chrome";

const workflows = [
  {
    href: "/secure-upload-portal/dda/login-and-setup",
    title: "Login and setup",
    body: "Sign in with Microsoft, connect the receiving OneDrive, and verify Current Status is Active.",
  },
  {
    href: "/secure-upload-portal/dda/generate-a-link",
    title: "Generate a link",
    body: "Pick a child, create a one-time parent link, and copy it from Active Links.",
  },
  {
    href: "/secure-upload-portal/dda/change-settings",
    title: "Change settings",
    body: "Update the upload folder, reference workbook, link timing, and allowed admin emails.",
  },
];

export default function DdaHomePage() {
  return (
    <DdaDocsChrome pathname="/secure-upload-portal/dda">
      <DdaDocArticle
        title="GMA Parent Upload Portal (DDA)"
        lead="Internal guides for Developmental Disabilities Association clinic staff and maintainers. This section is not linked from the public fenna.tech apps site."
      >
        <p>
          Live admin console:{" "}
          <a href="https://upload.develop.bc.ca/setup">
            upload.develop.bc.ca/setup
          </a>
          .
        </p>

        <h2>Admin workflows</h2>
        <div className="not-prose grid gap-3">
          {workflows.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl border border-forest/10 bg-card p-4 transition hover:border-moss/35"
            >
              <p className="font-semibold text-forest">{item.title}</p>
              <p className="mt-1 text-sm text-ink-soft">{item.body}</p>
            </Link>
          ))}
        </div>

        <h2>Also in this section</h2>
        <ul>
          <li>
            <Link href="/secure-upload-portal/dda/after-an-upload">
              After an upload
            </Link>{" "}
            — what staff do when a video arrives
          </li>
          <li>
            <Link href="/secure-upload-portal/dda/for-parents">For parents</Link>{" "}
            — what to tell families who received a link
          </li>
          <li>
            <Link href="/secure-upload-portal/dda/technical">
              Technical reference
            </Link>{" "}
            — architecture, APIs, Redis, Azure, and configuration for this
            deployment
          </li>
        </ul>
      </DdaDocArticle>
    </DdaDocsChrome>
  );
}
