import type { Metadata } from "next";
import Link from "next/link";
import { NavigateChrome } from "@/components/navigate-chrome";

export const metadata: Metadata = {
  title: "Terms of Service · NavigateMyDay",
  description:
    "Terms of service for the NavigateMyDay iOS app published by fenna.tech.",
};

export default function NavigateTosPage() {
  return (
    <NavigateChrome active="tos">
      <article className="mx-auto w-full max-w-3xl px-6 py-14 md:px-10 md:py-16">
        <p className="text-xs font-semibold tracking-[0.2em] text-moss uppercase">
          NavigateMyDay
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-ink">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-ink-soft">
          Last updated: August 16, 2026 · Applies only to the{" "}
          <strong className="text-ink">NavigateMyDay</strong> iOS app.
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-ink-soft">
          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Agreement
            </h2>
            <p>
              These terms cover use of NavigateMyDay, published by Marcus Fan
              under fenna.tech. By downloading or using the app, you agree to
              these terms. Questions:{" "}
              <a
                href="mailto:support@fenna.tech"
                className="font-medium text-forest underline-offset-2 hover:underline"
              >
                support@fenna.tech
              </a>
              .
            </p>
            <p>
              © 2026 fenna.tech, registered as a trade name of M2 Investments
              Corporation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              The service
            </h2>
            <p>NavigateMyDay provides:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                A dashboard of calendar events (Apple Calendar and/or Google
                Calendar) that include locations, plus places you save on device
              </li>
              <li>One-tap access to directions in your chosen maps app</li>
              <li>
                Optional leave-by suggestions when you allow device location
              </li>
              <li>
                Optional location groups for shared places, day sheets, and
                check-ins with people you invite
              </li>
            </ul>
            <p>
              When Google Calendar is connected, the app may list your
              calendars, read events, and create, update, or delete events when
              you do so in the app. It is not a full calendar replacement,
              turn-by-turn navigation engine, or medical / emergency service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Your responsibilities
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Use the app only in ways that are lawful and safe (including
                while driving — follow local laws and do not interact with the
                device unsafely)
              </li>
              <li>
                Keep your device and Google / Apple accounts secure; you are
                responsible for activity under your accounts, including calendar
                changes you make through the app
              </li>
              <li>
                Only connect calendars and share places or day sheets you are
                authorized to use; do not invite others to groups without their
                consent
              </li>
              <li>
                Do not reverse engineer, abuse, or disrupt the app or related
                services except where applicable law allows
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Third-party services
            </h2>
            <p>
              The app may rely on Apple (including EventKit / Apple Calendar),
              Google (Google Sign-In and the Google Calendar API with the{" "}
              <code className="rounded bg-mist px-1.5 py-0.5 text-[13px] text-ink">
                calendar.events
              </code>{" "}
              and{" "}
              <code className="rounded bg-mist px-1.5 py-0.5 text-[13px] text-ink">
                calendar.calendarlist.readonly
              </code>{" "}
              scopes), maps providers, and fenna.tech hosting for optional
              location-group features. Their terms and privacy policies apply to
              their services. fenna.tech is not responsible for third-party
              outages or changes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Privacy
            </h2>
            <p>
              How information is handled is described in the{" "}
              <Link
                href="/navigate/privacy"
                className="font-medium text-forest underline-offset-2 hover:underline"
              >
                Privacy Policy
              </Link>
              . That policy is part of how we operate the service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Availability and changes
            </h2>
            <p>
              We aim to keep NavigateMyDay reliable, but we do not guarantee
              uninterrupted availability. Features may change as we improve the
              product. We may suspend access that appears abusive or insecure.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Disclaimers
            </h2>
            <p>
              The app is provided <strong className="text-ink">as is</strong>{" "}
              and <strong className="text-ink">as available</strong>, to the
              fullest extent permitted by law. fenna.tech disclaims warranties
              of merchantability, fitness for a particular purpose, and
              non-infringement, except where such disclaimers are not allowed.
              Directions, travel times, and calendar sync depend on third-party
              data and may be incomplete or inaccurate.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Limitation of liability
            </h2>
            <p>
              To the fullest extent permitted by law, fenna.tech and Marcus Fan
              are not liable for indirect, incidental, special, consequential,
              or punitive damages, or for lost data, lost profits, missed
              appointments, or business interruption arising from use of the
              app. Where liability cannot be excluded, it is limited to the
              greater of (a) fees paid to fenna.tech for NavigateMyDay in the
              three months before the claim, or (b) CAD $100.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Contact
            </h2>
            <p>
              <a
                href="mailto:support@fenna.tech"
                className="font-medium text-forest underline-offset-2 hover:underline"
              >
                support@fenna.tech
              </a>
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Changes
            </h2>
            <p>
              We may update these terms. The current version is published at{" "}
              <Link
                href="/navigate/tos"
                className="font-medium text-forest underline-offset-2 hover:underline"
              >
                apps.fenna.tech/navigate/tos
              </Link>
              . Continued use after updates means you accept the revised terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Related
            </h2>
            <p>
              <Link
                href="/navigate/docs"
                className="font-medium text-forest underline-offset-2 hover:underline"
              >
                App home
              </Link>
              {" · "}
              <Link
                href="/navigate/privacy"
                className="font-medium text-forest underline-offset-2 hover:underline"
              >
                Privacy Policy
              </Link>
            </p>
          </section>
        </div>
      </article>
    </NavigateChrome>
  );
}
