export function SiteFooter() {
  return (
    <footer className="border-t border-forest/10 px-6 py-8 md:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
        <p>
          © 2026 fenna.tech, registered as a trade name of M2 Investments
          Corporation.
        </p>
        <a
          href="mailto:support@fenna.tech"
          className="font-medium text-forest underline-offset-2 hover:underline"
        >
          support@fenna.tech
        </a>
      </div>
    </footer>
  );
}
