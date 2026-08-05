export function SiteFooter() {
  return (
    <footer className="border-t border-forest/10 px-6 py-8 md:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} fenna.tech</p>
        <p>
          Questions? Visit{" "}
          <a
            href="https://fenna.tech"
            className="font-medium text-forest underline-offset-2 hover:underline"
          >
            fenna.tech
          </a>
        </p>
      </div>
    </footer>
  );
}
