import type { Metadata } from "next";
import Link from "next/link";
import { NavigateChrome } from "@/components/navigate-chrome";

export const metadata: Metadata = {
  title: "Privacy Policy · NavigateMyDay",
  description:
    "How NavigateMyDay accesses, uses, stores, and shares information — including Google user data from Google Calendar.",
};

export default function NavigatePrivacyPage() {
  return (
    <NavigateChrome active="privacy">
      <article className="mx-auto w-full max-w-3xl px-6 py-14 md:px-10 md:py-16">
        <p className="text-xs font-semibold tracking-[0.2em] text-moss uppercase">
          NavigateMyDay
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-ink">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-ink-soft">
          Last updated: August 16, 2026 · Applies only to the{" "}
          <strong className="text-ink">NavigateMyDay</strong> iOS app.
        </p>

        <div className="prose-navigate mt-10 space-y-8 text-[15px] leading-relaxed text-ink-soft">
          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Who we are
            </h2>
            <p>
              NavigateMyDay is published by Marcus Fan under fenna.tech. For
              privacy questions, email{" "}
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
              What the app does
            </h2>
            <p>
              NavigateMyDay helps you navigate to calendar events and saved
              places. It can show today’s events that include a location, let
              you pin favorite places, and open directions in your maps app
              with one tap.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Information we handle
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-forest/10 bg-card">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead className="border-b border-forest/10 bg-mist/40 text-ink">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Kind</th>
                    <th className="px-4 py-3 font-semibold">Examples</th>
                    <th className="px-4 py-3 font-semibold">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [
                      "Calendar data (Apple)",
                      "Event title, time, location, notes from calendars you allow",
                      "Show today’s stops and open directions",
                    ],
                    [
                      "Calendar data (Google)",
                      "Same fields from Google Calendar after you sign in",
                      "Show today’s stops, sync calendars, and create, update, or delete events you choose",
                    ],
                    [
                      "Google account basics",
                      "Email and display name from Google Sign-In",
                      "Show which Google account is connected",
                    ],
                    [
                      "Saved places",
                      "Names, addresses, and pins you add",
                      "Keep go-to destinations one tap away",
                    ],
                    [
                      "Location groups (optional)",
                      "Shared places, day-sheet events, check-ins you join or create",
                      "Coordinate stops with people you invite (e.g. assisted care)",
                    ],
                    [
                      "App preferences",
                      "Maps app choice, navigation mode, assisted-care settings",
                      "Remember how you want the app to work",
                    ],
                    [
                      "Device location (optional)",
                      "Approximate location when you allow it",
                      "Estimate travel time / leave-by suggestions",
                    ],
                  ].map(([kind, examples, purpose]) => (
                    <tr
                      key={kind}
                      className="border-b border-forest/5 last:border-0"
                    >
                      <td className="px-4 py-3 align-top font-medium text-ink">
                        {kind}
                      </td>
                      <td className="px-4 py-3 align-top">{examples}</td>
                      <td className="px-4 py-3 align-top">{purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              How we use Google user data
            </h2>
            <p>
              When you connect Google Calendar, NavigateMyDay requests access
              via Google Sign-In with these scopes only (not the broad{" "}
              <code className="rounded bg-mist px-1.5 py-0.5 text-[13px] text-ink">
                https://www.googleapis.com/auth/calendar
              </code>{" "}
              scope):
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <code className="rounded bg-mist px-1.5 py-0.5 text-[13px] text-ink">
                  https://www.googleapis.com/auth/calendar.events
                </code>{" "}
                — view and manage events (title, times, location, notes;
                create, update, or delete when you do so in the app)
              </li>
              <li>
                <code className="rounded bg-mist px-1.5 py-0.5 text-[13px] text-ink">
                  https://www.googleapis.com/auth/calendar.calendarlist.readonly
                </code>{" "}
                — list the calendars available on your account (read-only)
              </li>
            </ul>
            <p>With that access, the app may:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                List your calendars and read events so stops with locations
                appear on your dashboard
              </li>
              <li>
                Create, update, or delete Google Calendar events when you take
                those actions in the app (for example editing an event or
                publishing a day sheet)
              </li>
              <li>
                Keep a short-lived sync token on device so refreshes stay
                efficient
              </li>
            </ul>
            <p>
              NavigateMyDay does{" "}
              <strong className="text-ink">not</strong> request permission to
              create or delete calendars themselves — only to read your calendar
              list and to manage events on calendars you already have.
            </p>
            <p>
              Google OAuth tokens are stored in the iOS Keychain on your device
              so the app can stay signed in. NavigateMyDay does{" "}
              <strong className="text-ink">not</strong> upload your Google
              Calendar contents to fenna.tech servers for storage, advertising,
              or resale.
            </p>
            <p>
              NavigateMyDay&apos;s use of information received from Google APIs
              will adhere to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                className="font-medium text-forest underline-offset-2 hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Where data lives
            </h2>
            <p>
              Calendar events, saved places, preferences, and Google tokens are
              processed on your device (and, for Google Calendar, retrieved from
              or written to Google&apos;s servers when you are signed in and use
              those features). Optional location groups — shared places, day
              sheets, and check-ins — may use fenna.tech APIs only for the group
              data you explicitly join or create. fenna.tech does not keep a
              general archive of your full Google Calendar.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Sharing
            </h2>
            <p>We do not sell your personal information. We may share data only:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                With Google, Apple, or your maps provider as needed to provide
                the features you use (sign-in, calendar sync, directions)
              </li>
              <li>If required by law or to protect safety and security</li>
              <li>
                With your affirmative action — for example when you share a
                place or join a location group
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Your choices
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Disconnect Google in the app settings at any time; tokens are
                cleared from the Keychain
              </li>
              <li>
                Revoke access in your{" "}
                <a
                  href="https://myaccount.google.com/permissions"
                  className="font-medium text-forest underline-offset-2 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Google Account permissions
                </a>
              </li>
              <li>
                Delete the app to remove locally stored places and preferences
              </li>
              <li>
                Email{" "}
                <a
                  href="mailto:support@fenna.tech"
                  className="font-medium text-forest underline-offset-2 hover:underline"
                >
                  support@fenna.tech
                </a>{" "}
                with access or deletion questions
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Children
            </h2>
            <p>
              NavigateMyDay is not directed at children under 13. We do not
              knowingly collect personal information from children under 13.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Changes
            </h2>
            <p>
              We may update this policy as the product evolves. The current
              version is always published at{" "}
              <Link
                href="/navigate/privacy"
                className="font-medium text-forest underline-offset-2 hover:underline"
              >
                apps.fenna.tech/navigate/privacy
              </Link>
              . Material changes affecting Google user data will be reflected
              here before new uses begin.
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
                href="/navigate/tos"
                className="font-medium text-forest underline-offset-2 hover:underline"
              >
                Terms of Service
              </Link>
            </p>
          </section>
        </div>
      </article>
    </NavigateChrome>
  );
}
