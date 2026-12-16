import type { Metadata } from "next";
import {
  ContactEmail,
  IntLink,
  LegalDoc,
  List,
  Section,
} from "@/components/legal-doc";

export const metadata: Metadata = {
  title: "Terms of Use · NavigateMyDay",
  description:
    "The terms for using NavigateMyDay, provided by M2 Investments Corporation (doing business as fenna.tech).",
};

const toc = [
  { id: "who-we-are", title: "Who we are" },
  { id: "acceptance", title: "Accepting these terms" },
  { id: "license", title: "Your licence to use the app" },
  { id: "safety", title: "Safety and driving" },
  { id: "estimates", title: "Estimates only" },
  { id: "third-party", title: "Third-party services" },
  { id: "assisted-care", title: "Assisted Care and location groups" },
  { id: "acceptable-use", title: "Acceptable use" },
  { id: "user-content", title: "Your content" },
  { id: "availability", title: "Changes and availability" },
  { id: "disclaimer", title: "Disclaimer of warranties" },
  { id: "liability", title: "Limitation of liability" },
  { id: "indemnification", title: "Indemnification" },
  { id: "termination", title: "Termination" },
  { id: "governing-law", title: "Governing law and disputes" },
  { id: "app-store", title: "Apple App Store terms" },
  { id: "google-play", title: "Google Play terms" },
  { id: "changes", title: "Changes to these terms" },
  { id: "general", title: "General terms" },
  { id: "contact", title: "Contact us" },
];

export default function NavigateMyDayTermsPage() {
  return (
    <LegalDoc
      active="tos"
      title="Terms of Use"
      effectiveDate="October 29, 2026"
      lastUpdated="December 16, 2026"
      toc={toc}
      otherDoc={{ href: "/apps/navigate/privacy", title: "Privacy Policy" }}
    >
      <Section id="who-we-are" title="1. Who we are">
        <p>
          NavigateMyDay is provided by M2 Investments Corporation, which does
          business as fenna.tech. fenna.tech is a trade name (DBA) of M2
          Investments Corporation, established in 2026.
        </p>
        <p>
          In these terms, “we”, “us” and “our” mean M2 Investments
          Corporation, doing business as fenna.tech. M2 Investments
          Corporation is incorporated in British Columbia, Canada.
        </p>
        <p>
          These Terms of Use (“terms”) are an agreement between you and M2
          Investments Corporation. They cover the NavigateMyDay apps for iOS and
          Android and their related services, including location groups, and
          Siri shortcuts and CarPlay on iOS (together, the “app”).
        </p>
      </Section>

      <Section id="acceptance" title="2. Accepting these terms">
        <p>
          By downloading or using the app, you agree to these terms and to our{" "}
          <IntLink href="/apps/navigate/privacy">Privacy Policy</IntLink>. If
          you don’t agree, don’t use the app.
        </p>
        <p>
          You must be at least 13 years old to use the app. The app isn’t
          directed at children under 13. If you are under the age of majority
          where you live, you confirm that a parent or guardian has agreed to
          these terms for you.
        </p>
      </Section>

      <Section id="license" title="3. Your licence to use the app">
        <p>
          We give you a limited, revocable, non-exclusive, non-transferable
          licence to use the app on Apple or Android devices that you own or
          control, for your personal use, as allowed by these terms and the
          terms of the store you got the app from (the Apple Media Services
          Terms and Conditions or the Google Play Terms of Service). We keep
          all other rights in the app.
        </p>
      </Section>

      <Section id="safety" title="4. Safety and driving">
        <List>
          <li>
            <strong className="text-[var(--color-text-primary)]">Don’t interact with the app while driving.</strong>{" "}
            Set up your trip before you start moving, or ask a passenger.
          </li>
          <li>Always obey traffic laws, road signs, and road conditions.</li>
          <li>
            CarPlay and Siri features (on iOS) are for convenience only and don’t
            replace your own attention and judgment.
          </li>
          <li>You are solely responsible for your route and your safety.</li>
        </List>
      </Section>

      <Section id="estimates" title="5. Estimates only">
        <p>
          Travel times, leave-by times, reminders and addresses in the app are
          estimates based on third-party data. They may be wrong, late, or
          unavailable — for example because of traffic, outdated map data, a
          missing network connection, or your device’s notification or
          battery settings.
        </p>
        <p>
          We aren’t responsible for missed appointments, lateness, or any
          losses that result from relying on these estimates. Allow extra time
          for anything important.
        </p>
      </Section>

      <Section id="third-party" title="6. Third-party services">
        <p>
          The app works with services from other companies, such as Apple
          Maps, Google Maps, Google Calendar and Microsoft Outlook. Those
          services are governed by their own terms and privacy policies. We
          don’t control them and aren’t responsible for them, including their
          accuracy or availability.
        </p>
      </Section>

      <Section id="assisted-care" title="7. Assisted Care and location groups">
        <p>
          <strong className="text-[var(--color-text-primary)]">Not an emergency or safety service.</strong>{" "}
          The app, including Assisted Care mode, is not a medical, emergency,
          monitoring, location-tracking, or safety service. Don’t rely on it in
          an emergency — call your local emergency services.
        </p>
        <List>
          <li>
            Caregivers and group owners are responsible for the places, events
            and other content they add, and for having permission to share it,
            including information about other people.
          </li>
          <li>
            Content shared in a group is visible to the group’s members. Group
            owners can see each member’s device name (“iPhone” or “Android
            device”) and role.
          </li>
        </List>
      </Section>

      <Section id="acceptable-use" title="8. Acceptable use">
        <p>You agree not to:</p>
        <List>
          <li>use the app for anything unlawful;</li>
          <li>harass, threaten, stalk, or harm anyone;</li>
          <li>share other people’s personal information without their consent;</li>
          <li>
            reverse engineer, decompile, or disassemble the app, except where
            the law allows it despite this restriction;
          </li>
          <li>
            abuse, overload, disrupt, or gain unauthorized access to the app,
            our servers, or our API, or use automated means to access them
            other than through the app.
          </li>
        </List>
      </Section>

      <Section id="user-content" title="9. Your content">
        <p>
          You keep ownership of the places, events and other content you add
          to the app. You give us a limited licence to store, process and sync
          that content only as needed to make the app’s features work, such as
          sharing it with members of your groups.
        </p>
      </Section>

      <Section id="availability" title="10. Changes and availability">
        <p>
          We may change, suspend, or discontinue any part of the app at any
          time. We don’t guarantee that the app or our servers will always be
          available or error-free, and we don’t guarantee backup of your data.
          Keep your own copies of anything important.
        </p>
      </Section>

      <Section id="disclaimer" title="11. Disclaimer of warranties">
        <p>
          To the maximum extent the law allows, the app is provided “as is”
          and “as available”, without warranties of any kind, whether express
          or implied, including warranties of merchantability, fitness for a
          particular purpose, accuracy, and non-infringement.
        </p>
      </Section>

      <Section id="liability" title="12. Limitation of liability">
        <p>
          To the maximum extent the law allows, M2 Investments Corporation will
          not be liable for any indirect, incidental, special, consequential,
          or punitive damages, or for lost profits, data, or opportunities,
          arising from or related to the app or these terms.
        </p>
        <p>
          To the maximum extent the law allows, our total liability for all
          claims related to the app or these terms is limited to the greater
          of (a) the amount you paid for the app in the 12 months before the
          claim, or (b) CAD $50.
        </p>
        <p>
          Some places don’t allow certain warranties to be excluded or
          liability to be limited — for example, for death or personal injury
          caused by negligence, for fraud, or for rights you have as a
          consumer that can’t be waived. In those places, these limits apply
          only to the extent the law allows, and nothing in these terms limits
          those rights.
        </p>
      </Section>

      <Section id="indemnification" title="13. Indemnification">
        <p>
          To the extent the law allows, you agree to defend, indemnify, and
          hold harmless M2 Investments Corporation and its officers, directors
          and employees from claims, losses and expenses (including reasonable
          legal fees) arising from your misuse of the app, your violation of
          these terms, or content you share through the app.
        </p>
      </Section>

      <Section id="termination" title="14. Termination">
        <p>
          You can stop using the app at any time by deleting it. We may suspend
          or end your access, including access to location groups, if you
          break these terms or if we discontinue the app. Sections that by
          their nature should continue (such as Your content, Disclaimer,
          Limitation of liability, Indemnification and Governing law) survive
          termination.
        </p>
      </Section>

      <Section id="governing-law" title="15. Governing law and disputes">
        <p>
          These terms are governed by the laws of the Province of British
          Columbia and the federal laws of Canada that apply there, without
          regard to conflict-of-law rules. Any dispute will be resolved in the
          courts of British Columbia, unless the law where you live gives you
          the right to bring a claim in your local courts. Nothing in these
          terms takes away consumer protection rights you have under the law
          where you live.
        </p>
      </Section>

      <Section id="app-store" title="16. Apple App Store terms">
        <p>If you got the app from the Apple App Store:</p>
        <List>
          <li>
            These terms are between you and M2 Investments Corporation only,
            not Apple. M2 Investments Corporation, not Apple, is solely
            responsible for the app and its content.
          </li>
          <li>
            Your licence is limited to use on Apple-branded products you own
            or control, as permitted by the Usage Rules in the Apple Media
            Services Terms and Conditions.
          </li>
          <li>
            Apple has no obligation to provide any maintenance or support for
            the app.
          </li>
          <li>
            If the app fails to meet any applicable warranty, you may notify
            Apple, and Apple may refund the purchase price (if any). To the
            maximum extent the law allows, Apple has no other warranty
            obligation for the app.
          </li>
          <li>
            Apple isn’t responsible for any claims by you or a third party
            about the app or your use of it, including product liability
            claims, claims that the app fails to meet legal or regulatory
            requirements, and claims under consumer protection, privacy, or
            similar laws. Any such responsibility rests with M2 Investments
            Corporation, to the extent these terms don’t disclaim it.
          </li>
          <li>
            If a third party claims that the app or your use of it infringes
            their intellectual property rights, M2 Investments Corporation, not
            Apple, is responsible for investigating, defending, settling and
            discharging that claim.
          </li>
          <li>
            You confirm that you are not located in a country subject to a U.S.
            Government embargo or designated as a “terrorist supporting”
            country, and that you are not on any U.S. Government list of
            prohibited or restricted parties.
          </li>
          <li>
            Questions, complaints or claims about the app should be sent to us
            using the contact details in section 20.
          </li>
          <li>
            Apple and its subsidiaries are third-party beneficiaries of these
            terms. Once you accept these terms, Apple has the right (and is
            considered to have accepted the right) to enforce them against you
            as a third-party beneficiary.
          </li>
        </List>
      </Section>

      <Section id="google-play" title="17. Google Play terms">
        <p>If you got the app from Google Play:</p>
        <List>
          <li>
            These terms are between you and M2 Investments Corporation only,
            not Google. M2 Investments Corporation, not Google, is solely
            responsible for the app and its content.
          </li>
          <li>
            Your use of Google Play is also governed by the Google Play Terms
            of Service. Google has no obligation to provide any maintenance or
            support for the app.
          </li>
          <li>
            Questions, complaints or claims about the app should be sent to us
            using the contact details in section 20.
          </li>
        </List>
      </Section>

      <Section id="changes" title="18. Changes to these terms">
        <p>
          We may update these terms from time to time. When we do, we will
          change the “Last updated” date above, and for significant changes we
          will give notice in the app or by other reasonable means. If you keep
          using the app after the changes take effect, you accept the updated
          terms. The current version is always at
          fenna.tech/apps/navigate/terms.
        </p>
      </Section>

      <Section id="general" title="19. General terms">
        <List>
          <li>
            <strong className="text-[var(--color-text-primary)]">Severability.</strong> If any part of
            these terms is found unenforceable, the rest stays in effect.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">Entire agreement.</strong> These terms
            and our Privacy Policy are the entire agreement between you and us
            about the app.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">No waiver.</strong> If we don’t
            enforce a term, that doesn’t mean we give up the right to enforce
            it later.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">Assignment.</strong> You may not
            transfer these terms. We may transfer them as part of a merger,
            acquisition, or sale of assets.
          </li>
        </List>
      </Section>

      <Section id="contact" title="20. Contact us">
        <p>For questions, complaints, or support:</p>
        <p>
          Email <ContactEmail />. M2 Investments Corporation (doing business
          as fenna.tech).
        </p>
      </Section>
    </LegalDoc>
  );
}
