import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-forest/10 px-6 py-8 md:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} fenna.tech</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href="mailto:support@fenna.tech"
            className="font-medium text-forest underline-offset-2 hover:underline"
          >
            support@fenna.tech
          </a>
          <Link
            href="/dda/docs/privacy"
            className="underline-offset-2 hover:text-forest hover:underline"
          >
            Privacy
          </Link>
          <Link
            href="/dda/docs/tos"
            className="underline-offset-2 hover:text-forest hover:underline"
          >
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
