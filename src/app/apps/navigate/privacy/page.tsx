import type { Metadata } from "next";
import {
  ContactEmail,
  ExtLink,
  LegalDoc,
  List,
  Section,
} from "@/components/legal-doc";

export const metadata: Metadata = {
  title: "Privacy Policy · NavigateMyDay",
  description:
    "How NavigateMyDay, provided by M2 Investments Corporation (doing business as fenna.tech), handles your information.",
};

const toc = [
  { id: "who-we-are", title: "Who we are" },
  { id: "what-the-app-does", title: "What the app does" },
  { id: "on-device", title: "Information that stays on your device" },
  { id: "calendar-access", title: "Calendar access" },
  { id: "google-calendar-data", title: "Google Calendar data" },
  { id: "location-groups", title: "Information sent to our servers" },
  { id: "service-providers", title: "Service providers" },
  { id: "google-limited-use", title: "Google user data (Limited Use)" },
  { id: "what-we-dont-do", title: "What we don't do" },
  { id: "retention", title: "Retention and deletion" },
  { id: "security", title: "Security" },
  { id: "transfers", title: "International transfers" },
  { id: "your-rights", title: "Your privacy rights" },
  { id: "children", title: "Children" },
  { id: "changes", title: "Changes to this policy" },
  { id: "contact", title: "Contact us" },
];

export default function NavigateMyDayPrivacyPage() {
  return (
    <LegalDoc
      active="privacy"
      title="Privacy Policy"
      effectiveDate="October 29, 2026"
      lastUpdated="December 16, 2026"
      toc={toc}
      otherDoc={{ href: "/apps/navigate/terms", title: "Terms of Use" }}
    >
      <Section id="who-we-are" title="1. Who we are">
        <p>
          NavigateMyDay is provided by M2 Investments Corporation, which does
          business as fenna.tech. fenna.tech is a trade name (DBA) of M2
          Investments Corporation, established in 2026.
        </p>
        <p>
          In this policy, “we”, “us” and “our” mean M2 Investments Corporation,
          doing business as fenna.tech. M2 Investments Corporation is the data
          controller for the personal information described here.
        </p>
        <p>
          M2 Investments Corporation is incorporated in British Columbia,
          Canada.
        </p>
        <p>
          This policy applies only to the NavigateMyDay apps for iOS and
          Android and their related services.
        </p>
      </Section>

      <Section id="what-the-app-does" title="2. What the app does">
        <p>
          NavigateMyDay links your calendar events to places, estimates travel
          time, sends “leave by” reminders, and opens Apple Maps (iOS) or Google
          Maps for directions. It does not provide turn-by-turn navigation itself.
        </p>
        <p>It also offers:</p>
        <List>
          <li>
            <strong className="text-[var(--color-text-primary)]">Assisted Care mode</strong> (optional):
            a caregiver sets up places and shared events for someone who needs
            a simpler, read-only screen.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">Location groups</strong> (optional):
            members share places and events with each other.
          </li>
          <li>Siri shortcuts and CarPlay, on iOS only.</li>
        </List>
      </Section>

      <Section id="on-device" title="3. Information that stays on your device">
        <p>The following stays on your device and is not sent to our servers:</p>
        <List>
          <li>your private places, settings and chosen calendars;</li>
          <li>
            calendar events the app reads from Apple Calendar (iOS only),
            Google Calendar or Microsoft Outlook;
          </li>
          <li>
            camera images, which are used only to scan a group invite QR code
            and are not saved or sent anywhere;
          </li>
          <li>
            your location, which is used only to estimate travel time and
            suggest nearby addresses. On Android, the start and end points of
            a trip are sent to us to estimate travel time and are not stored
            (see section 6).
          </li>
        </List>
        <p>
          Some of this information is processed by Apple, Google or Microsoft
          to provide their services (for example, travel-time estimates). See{" "}
          <a href="#service-providers" className="font-medium text-[var(--color-accent-text)] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded-xs">
            Service providers
          </a>
          .
        </p>
      </Section>

      <Section id="calendar-access" title="4. Calendar access">
        <List>
          <li>
            <strong className="text-[var(--color-text-primary)]">Apple Calendar</strong> access uses
            the standard iOS permission. You can change it at any time in iOS
            Settings. Apple Calendar is not available on Android.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">Google Calendar and Microsoft Outlook</strong>{" "}
            access uses OAuth sign-in. The sign-in is stored securely on your
            device and is used only to read and write your calendar events
            from the device.
          </li>
        </List>
        <p>
          We do not send your calendar contents to our servers, except shared
          group events that you choose to create (see section 6).
        </p>
      </Section>

      <Section id="google-calendar-data" title="5. Google Calendar data">
        <p>
          When you connect a Google account, the app asks Google for access to
          your calendar events and your list of calendars. It reads only:
        </p>
        <List>
          <li>the title, start and end times, and location of each event;</li>
          <li>
            your calendar list: each calendar’s name, colour, and whether you
            can edit it;
          </li>
          <li>
            the email address of the Google account, which the app shows so
            you know which account is connected.
          </li>
        </List>
        <p>
          The app looks at events from today to 31 days ahead. It doesn’t read
          event notes (descriptions), attendees or attachments.
        </p>
        <p>
          When you create, edit or delete an event in the app on a Google
          calendar, the app sends that change to Google. It sends only the
          title, location, and start and end times.
        </p>
        <p>
          This data stays on your device. It is cached there so the app works
          offline, and the cache is cleared when you disconnect the account.
          It is never sent to our servers, except shared group events you
          choose to create (see section 6).
        </p>
      </Section>

      <Section id="location-groups" title="6. Information sent to our servers">
        <p>
          We receive information on our servers (fenna.tech/api) in two cases:
          travel times on Android, and location groups.
        </p>
        <p>
          <strong className="text-[var(--color-text-primary)]">Travel times on Android.</strong> Android has
          no built-in travel-time service, so the app sends us the start and
          end coordinates of a trip, the travel mode and a random install
          identifier (device ID). We round the coordinates to about 11 metres
          and pass them to OpenRouteService, which returns a route. We keep the
          result in memory for a few minutes so repeat requests are faster, and
          don’t store or log the coordinates. The device ID is used only to
          limit how many requests one install can make.
        </p>
        <p>
          <strong className="text-[var(--color-text-primary)]">Location groups.</strong> When you use
          location groups, we receive:
        </p>
        <List>
          <li>group names;</li>
          <li>shared place names and addresses;</li>
          <li>shared event titles, times and locations;</li>
          <li>
            one of the following to identify you as a member: a random install
            identifier (device ID), a device name you enter, <em>or</em> the
            verified email address of the Google or Microsoft account you
            connect. For a connected account, we receive a signed sign-in
            token, verify it, and keep the email address and account
            identifier;
          </li>
          <li>your role in the group.</li>
        </List>
        <p>
          <strong className="text-[var(--color-text-primary)]">Who can see it:</strong> group content
          is visible to the group’s members. Group owners can see members’
          device names or email addresses.
        </p>
        <p>
          We use this information only to provide and sync location groups and
          Assisted Care features.
        </p>
      </Section>

      <Section id="service-providers" title="7. Service providers">
        <p>We use these providers to run the app’s features:</p>
        <List>
          <li><strong className="text-[var(--color-text-primary)]">Vercel</strong> – hosts our API.</li>
          <li>
            <strong className="text-[var(--color-text-primary)]">Neon</strong> – Postgres database for
            location-group data, provided through Vercel.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">Google</strong> – sign-in, the Google
            Calendar API, and address suggestions (Google Places), which
            receive the address text you type.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">OpenRouteService</strong> (HeiGIT,
            Germany) – travel times on Android. It receives the rounded start
            and end points of a trip, not your device ID.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">Microsoft</strong> – sign-in and the
            Microsoft Graph Calendar API.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">Apple</strong> – on iOS, MapKit
            travel times and address search, Siri, and iCloud Keychain and
            Calendar.
          </li>
        </List>
        <p>
          When you open directions, the destination address is passed to Apple
          Maps or Google Maps. Those apps handle it under their own privacy
          policies.
        </p>
      </Section>

      <Section id="google-limited-use" title="8. Google user data (Limited Use)">
        <p>
          NavigateMyDay’s use of information received from Google APIs follows
          the{" "}
          <ExtLink href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </ExtLink>
          , including its Limited Use requirements.
        </p>
        <p>
          Google user data is used only to provide the calendar features you
          see in the app. It is not transferred, sold, or used for advertising
          or to train AI models.
        </p>
      </Section>

      <Section id="what-we-dont-do" title="9. What we don’t do">
        <List>
          <li>We don’t show ads.</li>
          <li>We don’t track you across other companies’ apps or websites.</li>
          <li>We don’t sell or share your personal data for advertising.</li>
          <li>We don’t use third-party analytics or crash-reporting SDKs.</li>
        </List>
      </Section>

      <Section id="retention" title="10. Retention and deletion">
        <List>
          <li>You can leave a group at any time.</li>
          <li>Group owners can delete a group or remove a device.</li>
          <li>
            Deleted group data is first marked as deleted so that members’
            devices can sync the deletion, and is then permanently removed
            within a reasonable time.
          </li>
          <li>Retry keys (used to avoid duplicate requests) are kept for 24 hours.</li>
          <li>Deleting the app removes the data stored on your device.</li>
          <li>
            Disconnecting Google or Microsoft in the app revokes the app’s
            access to that account.
          </li>
          <li>
            You can email <ContactEmail /> to ask us to delete your group data.
          </li>
        </List>
      </Section>

      <Section id="security" title="11. Security">
        <p>
          Data is sent over HTTPS. Group access tokens are stored hashed on our
          server and on your device in the iOS Keychain or the Android
          Keystore. No method of
          transmission or storage is 100% secure, so we can’t guarantee
          absolute security.
        </p>
      </Section>

      <Section id="transfers" title="12. International transfers">
        <p>
          We are based in Canada. Our service providers, Vercel and Neon, store
          and process location-group data in the United States, and Google,
          Microsoft, Apple and OpenRouteService may process data in other countries. Those countries may have different data
          protection laws from where you live. Where the law requires it, we
          rely on safeguards such as the providers’ standard contractual
          clauses to protect data transferred from the EU or UK.
        </p>
      </Section>

      <Section id="your-rights" title="13. Your privacy rights">
        <p>
          Depending on where you live, you may have rights over your personal
          information, including under the EU General Data Protection
          Regulation (GDPR), the UK GDPR, Canada’s Personal Information
          Protection and Electronic Documents Act (PIPEDA), British Columbia’s
          Personal Information Protection Act (BC PIPA), and the California Consumer Privacy
          Act as amended by the California Privacy Rights Act (CCPA/CPRA).
        </p>
        <p><strong className="text-[var(--color-text-primary)]">GDPR and UK GDPR.</strong> You may have the right to:</p>
        <List>
          <li>access the personal information we hold about you;</li>
          <li>correct inaccurate information;</li>
          <li>delete your information;</li>
          <li>restrict or object to certain processing;</li>
          <li>receive your information in a portable format;</li>
          <li>withdraw consent where we rely on consent;</li>
          <li>complain to your local data protection authority.</li>
        </List>
        <p>
          <strong className="text-[var(--color-text-primary)]">Canada (PIPEDA and BC PIPA).</strong>{" "}
          You may have the right to access the personal information we hold
          about you, ask us to correct it, withdraw your consent (subject to
          legal or contractual limits), and complain to the Office of the
          Privacy Commissioner of Canada or the Office of the Information and
          Privacy Commissioner for British Columbia.
        </p>
        <p><strong className="text-[var(--color-text-primary)]">California (CCPA/CPRA).</strong> You may have the right to:</p>
        <List>
          <li>know what personal information we collect, use and disclose;</li>
          <li>access, correct and delete your personal information;</li>
          <li>
            opt out of the sale or sharing of personal information (we don’t
            sell or share it for advertising);
          </li>
          <li>not be discriminated against for exercising these rights.</li>
        </List>
        <p>
          <strong className="text-[var(--color-text-primary)]">How to make a request.</strong> Email{" "}
          <ContactEmail /> and tell us what you’d like to do. Because most data
          stays on your device, we can usually only act on location-group data
          we hold on our servers. To help us find it, include your group name
          and the device name or email address you use in the group. We may
          need to verify your request. We will respond within the time the law requires. An authorized
          agent may make a request for you where the law allows.
        </p>
        <p>
          Much of your data can also be managed directly in the app: leave a
          group, disconnect an account, or delete the app.
        </p>
      </Section>

      <Section id="children" title="14. Children">
        <p>
          NavigateMyDay is not directed at children under 13, and you must be
          at least 13 to use it. We do not knowingly collect personal
          information from children under 13. If you believe a child under 13
          has given us information, contact us and we will delete it.
        </p>
      </Section>

      <Section id="changes" title="15. Changes to this policy">
        <p>
          We may update this policy from time to time. When we do, we will
          change the “Last updated” date above, and for significant changes we
          will give notice in the app or by other reasonable means. The current
          version is always at fenna.tech/apps/navigate/privacy.
        </p>
      </Section>

      <Section id="contact" title="16. Contact us">
        <p>For privacy questions, requests, or support:</p>
        <p>
          Email <ContactEmail />. Please include “NavigateMyDay privacy” in
          the subject line.
        </p>
      </Section>
    </LegalDoc>
  );
}
