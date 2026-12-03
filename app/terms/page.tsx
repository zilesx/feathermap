import type { Metadata } from "next";
import "../legal.css";

export const metadata: Metadata = {
  title: "Terms and Conditions — FeatherMap",
  description: "Terms of service governing FeatherMap accounts, subscriptions, community bird activity reports, and wildlife compliance.",
};

export default function TermsPage() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <a className="legal-brand" href="/">
          <span className="legal-mark" aria-hidden="true">F</span>
          <span>FEATHERMAP</span>
        </a>
        <nav className="legal-nav" aria-label="Legal navigation">
          <a href="/terms" aria-current="page">Terms &amp; Conditions</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/">Back to Map</a>
        </nav>
      </header>

      <article className="legal-doc">
        <div className="legal-hero">
          <span className="legal-eyebrow">LEGAL · TERMS OF SERVICE</span>
          <h1>Terms and Conditions</h1>
          <p className="legal-meta">Effective date: December 2, 2026 · Applies to feather-map.com and FeatherMap applications</p>
        </div>

        <p className="legal-summary">
          <strong>Plain-English summary:</strong> FeatherMap provides privacy-safe migratory bird activity maps, community
          sighting reports, and private field journals. By creating an account or using FeatherMap, you agree to share
          honest observations, respect other members’ location privacy, follow all wildlife and land-access laws, and abide
          by the billing terms below for paid memberships.
        </p>

        <section>
          <h2>1. Acceptance of These Terms</h2>
          <p>
            These Terms and Conditions (“Terms”) govern your access to and use of the FeatherMap website, API, and
            related services (“FeatherMap,” “we,” “us,” or “our”). By accessing or using FeatherMap, you agree to be
            bound by these Terms and our <a href="/privacy">Privacy Policy</a>. If you do not agree, do not use FeatherMap.
          </p>
        </section>

        <section>
          <h2>2. Accounts &amp; Eligibility</h2>
          <ul>
            <li>You must be at least 18 years old (or the age of majority in your jurisdiction, or have parent/guardian permission) to create an account or purchase a paid subscription.</li>
            <li>You are responsible for maintaining the confidentiality of your password, multi-factor authentication credentials, and active sessions, and for all activity under your account.</li>
            <li>We may suspend or terminate accounts that violate these Terms, submit fraudulent or unsafe content, abuse platform infrastructure, or attempt to bypass access controls.</li>
          </ul>
        </section>

        <section>
          <h2>3. Membership Tiers, Subscriptions &amp; Billing</h2>
          <p>FeatherMap offers tiered membership access, which may include:</p>
          <div className="legal-grid">
            <div className="legal-card">
              <h3>Free</h3>
              <p>Read-only access to high-level regional migratory bird activity grouped by category.</p>
            </div>
            <div className="legal-card">
              <h3>Supporter</h3>
              <p>Paid recurring plan adding category-level drill-down, sighting reports, comments, confirmations, and saved sightings.</p>
            </div>
            <div className="legal-card">
              <h3>Founding Member</h3>
              <p>Invitation or administrator-assigned lifetime access (free for life) including species details, field notes, and harvest journal, excluding future AI-enabled features.</p>
            </div>
            <div className="legal-card">
              <h3>Pro &amp; Organization</h3>
              <p>Paid recurring plans providing full species/subspecies details, photos, weather, banded bird tracking, private field notes, harvest journal, and future AI-enabled capabilities.</p>
            </div>
          </div>
          <ul>
            <li><strong>Payment Processing:</strong> Paid subscriptions are billed through <strong>Stripe</strong> on a recurring monthly or annual basis. You authorize Stripe to charge your chosen payment method at each renewal period plus any applicable taxes.</li>
            <li><strong>Upgrades, Downgrades &amp; Cancellations:</strong> You can upgrade, downgrade, update your payment method, download invoices, or cancel anytime through <em>Account → Membership &amp; billing → Manage subscription</em>. Cancellations stop future renewals and retain access through the end of the current paid period.</li>
            <li><strong>Refunds:</strong> Unless required by applicable law, partial billing periods and unused subscription time are non-refundable once charged. If you believe a billing error occurred, contact us within 14 days at <a href="mailto:support@feather-map.com">support@feather-map.com</a>.</li>
            <li><strong>Plan Changes:</strong> We may update pricing or tier features prospectively with reasonable advance notice before your next renewal.</li>
          </ul>
        </section>

        <section>
          <h2>4. Community Reports, Content &amp; Acceptable Use</h2>
          <p>
            You retain ownership of sightings, comments, field notes, and photos you submit (“User Content”). By posting
            community sightings, comments, or photos, you grant FeatherMap a non-exclusive, worldwide, royalty-free license
            to host, process (including location blurring and photo metadata scrubbing), aggregate, and display that content
            as part of operating and improving FeatherMap. Private harvest journal records remain private to your account
            except where included in privacy-safe, non-identifiable regional aggregates.
          </p>
          <p>You agree not to:</p>
          <ul>
            <li>Submit knowingly false, fabricated, spam, or misleading bird activity reports.</li>
            <li>Harass, threaten, impersonate, or dox other members, or post illegal, infringing, or explicit content.</li>
            <li>Attempt to reverse-engineer, triangulate, or expose the exact coordinates, blinds, leases, or private property of other reporters.</li>
            <li>Scrape, spider, automated-query, or resell FeatherMap data without written permission.</li>
            <li>Use FeatherMap to trespass, violate wildlife protection rules, or disturb protected nesting or roosting sites.</li>
          </ul>
        </section>

        <section>
          <h2>5. Location Protection</h2>
          <p>
            FeatherMap is designed to protect exact hunting and birding spots. Public community sightings are displayed as
            randomized activity zones rather than exact GPS pins, and uploaded photos have EXIF/GPS metadata stripped
            before storage. However, you remain responsible for ensuring your written comments and photos do not
            inadvertently reveal private landmarks, license plates, or personal information.
          </p>
        </section>

        <section>
          <h2>6. Wildlife, Land Access &amp; Hunting Regulations Disclaimer</h2>
          <p>
            <strong>FeatherMap is strictly informational.</strong> Bird activity reports, migration overlays, weather
            snapshots, and any regulatory summaries are community-sourced or reference tools only. FeatherMap does not
            verify land ownership, grant permission to access private or public property, or guarantee the legality of
            hunting or observing wildlife in any area.
          </p>
          <p>
            Season dates, shooting hours, bag limits, permits, stamps, refuge closures, and access laws change frequently.
            You are solely responsible for verifying and complying with all federal, state, provincial, tribal, refuge,
            local, and property-specific regulations — including official guidance from the{" "}
            <a href="https://www.fws.gov/law/migratory-bird-hunting-regulations" target="_blank" rel="noopener noreferrer">
              U.S. Fish &amp; Wildlife Service
            </a>{" "}
            — and for reporting official band recoveries to the appropriate wildlife authority.
          </p>
        </section>

        <section>
          <h2>7. Intellectual Property</h2>
          <p>
            The FeatherMap name, logo, software, design, map visualizations, and curated catalogs are owned by FeatherMap
            and protected by applicable intellectual property laws. Map base tiles and geocoding rely on OpenStreetMap
            contributors and third-party data providers subject to their respective licenses.
          </p>
        </section>

        <section>
          <h2>8. Disclaimers &amp; Limitation of Liability</h2>
          <p>
            FeatherMap is provided “AS IS” and “AS AVAILABLE” without warranties of any kind, express or implied,
            including accuracy of wildlife reports, weather data, or uninterrupted availability. Outdoor activities and
            hunting carry inherent risks; you assume full responsibility for your safety and decisions in the field.
          </p>
          <p>
            To the fullest extent permitted by law, FeatherMap will not be liable for any indirect, incidental, special,
            consequential, or punitive damages, or loss of data, revenue, or opportunity. Our total aggregate liability
            arising out of or relating to these Terms or your use of FeatherMap will not exceed the greater of (a) the
            amount you paid FeatherMap in the 12 months preceding the claim, or (b) $50 USD.
          </p>
        </section>

        <section>
          <h2>9. Changes to These Terms &amp; Contact</h2>
          <p>
            We may revise these Terms periodically. When we make material changes, we will update the effective date above
            and notify active account holders where appropriate. Continued use of FeatherMap after changes take effect
            constitutes acceptance of the revised Terms.
          </p>
          <p>
            Questions about these Terms or billing? Contact us at{" "}
            <a href="mailto:support@feather-map.com">support@feather-map.com</a>.
          </p>
        </section>
      </article>

      <footer className="legal-footer">
        <span>© {new Date().getFullYear()} FeatherMap</span>
        <div>
          <a href="/terms">Terms &amp; Conditions</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/">Map</a>
        </div>
      </footer>
    </main>
  );
}
