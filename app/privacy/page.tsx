import type { Metadata } from "next";
import "../legal.css";

export const metadata: Metadata = {
  title: "Privacy Policy — FeatherMap",
  description: "How FeatherMap protects your exact location, handles account and sighting data, processes Stripe billing, and honors account deletion.",
};

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <a className="legal-brand" href="/">
          <span className="legal-mark" aria-hidden="true">F</span>
          <span>FEATHERMAP</span>
        </a>
        <nav className="legal-nav" aria-label="Legal navigation">
          <a href="/terms">Terms &amp; Conditions</a>
          <a href="/privacy" aria-current="page">Privacy Policy</a>
          <a href="/">Back to Map</a>
        </nav>
      </header>

      <article className="legal-doc">
        <div className="legal-hero">
          <span className="legal-eyebrow">LEGAL · PRIVACY POLICY</span>
          <h1>Privacy Policy</h1>
          <p className="legal-meta">Effective date: December 2, 2026 · Applies to feather-map.com and FeatherMap applications</p>
        </div>

        <p className="legal-summary">
          <strong>Privacy at the core of FeatherMap:</strong> We do <strong>not</strong> sell your personal information.
          Exact coordinates you submit for bird activity reports are never shown to other users — public reports are
          displayed only as randomized activity zones or regional aggregates, uploaded photos are scrubbed of EXIF/GPS
          metadata, and your harvest journal stays private to your account.
        </p>

        <section>
          <h2>1. Information We Collect</h2>
          <ul>
            <li><strong>Account &amp; Profile Information:</strong> Your email address, password hash (managed via authentication), display name, optional first/last name, broad region, short bio, distance units, attribution preference, and map/email notification preferences.</li>
            <li><strong>Bird Activity &amp; Field Records:</strong> Sightings (species, subspecies, flock count range, behavior, observation time, optional field notes, optional weather, banded bird details), comments, confirmations, saved map views, and private harvest journal outings.</li>
            <li><strong>Location Data:</strong> When you choose to share a report or use “Current location,” we receive coordinates to display your own pin privately to you, generate a blurred/randomized public activity zone, and compute regional category heatmaps. We do not continuously track your background location.</li>
            <li><strong>Uploaded Photos:</strong> Images attached to sightings or product feedback. Before storage, FeatherMap automatically strips embedded EXIF, camera, and GPS metadata from uploaded JPEG, PNG, and WebP images.</li>
            <li><strong>Subscription &amp; Billing Data:</strong> Payments and card details are collected and processed directly by <strong>Stripe</strong>. FeatherMap never sees or stores your full payment card number; we store only Stripe customer/subscription identifiers, membership tier, billing status, and period dates.</li>
            <li><strong>Security, Session &amp; Technical Logs:</strong> Active session records (browser/OS label and last-seen time so you can sign out devices), hashed IP prefixes for rate limiting and abuse prevention, security audit events (e.g., password changes, MFA enrollment), and optional browser diagnostics if you submit product feedback.</li>
          </ul>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <ul>
            <li>Provide, maintain, and personalize the FeatherMap map, activity feeds, saved views, and private harvest journal.</li>
            <li>Protect exact reporting spots by transforming submitted coordinates into randomized zones and regional aggregates.</li>
            <li>Manage membership entitlements, subscription billing, and invoices through Stripe.</li>
            <li>Send transactional email notifications (account recovery, security alerts, subscription updates, comment/confirmation notices, and feedback replies) via Postmark according to your preferences.</li>
            <li>Prevent spam, enforce community moderation, diagnose reliability issues, and protect account security.</li>
          </ul>
        </section>

        <section>
          <h2>3. What Other Users Can &amp; Cannot See</h2>
          <div className="legal-grid">
            <div className="legal-card">
              <h3>Visible to eligible community members</h3>
              <p>
                Randomized activity zones, regional category density aggregates, bird category/species details (based on
                viewer membership tier), flock size range, behavior, observation time, comments, and your chosen public
                attribution (first name + last initial, or “FeatherMap member” if attribution is turned off).
              </p>
            </div>
            <div className="legal-card">
              <h3>Always kept private</h3>
              <p>
                Your exact report coordinates, email address, private harvest journal entries, saved map locations,
                active session list, MFA settings, Stripe payment methods, and internal moderation/security records.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2>4. Service Providers &amp; Data Sharing</h2>
          <p>
            We do <strong>not</strong> sell, rent, or trade your personal data to advertisers or data brokers. We share
            limited data only with trusted infrastructure providers needed to run FeatherMap:
          </p>
          <ul>
            <li><strong>Stripe:</strong> Subscription checkout, customer portal, payment processing, tax calculation, and invoice hosting.</li>
            <li><strong>Postmark:</strong> Delivery of transactional account, security, billing, and notification emails.</li>
            <li><strong>Cloudflare:</strong> Edge routing, TLS encryption, and DDoS/network protection.</li>
            <li><strong>OpenStreetMap &amp; Nominatim:</strong> Map tile rendering and optional place search queries.</li>
            <li><strong>Open-Meteo:</strong> Optional regional weather snapshots fetched using approximate observation coordinates.</li>
          </ul>
          <p>
            We may also disclose information if required by valid legal process or to protect the safety, rights, or
            integrity of FeatherMap and its users.
          </p>
        </section>

        <section>
          <h2>5. Cookies &amp; Local Storage</h2>
          <p>
            FeatherMap uses browser local storage strictly for essential functionality: keeping your signed-in session
            active, remembering your light/dark appearance preference, caching queued offline report drafts on your
            device, and storing device-saved sightings. We do not use third-party advertising trackers or behavioral ad
            cookies.
          </p>
        </section>

        <section>
          <h2>6. Security</h2>
          <p>
            We use layered technical safeguards including HTTPS/TLS encryption in transit, strong password hashing,
            optional authenticator-app multi-factor authentication (TOTP MFA), session idle/absolute timeouts with
            per-device sign-out, server-side EXIF stripping on uploaded photos, role-based administrative access controls,
            and API rate limiting. No online system can guarantee absolute security, so please use a strong, unique
            password.
          </p>
        </section>

        <section>
          <h2>7. Data Retention &amp; Self-Service Deletion</h2>
          <ul>
            <li><strong>Active Accounts:</strong> We retain your profile, sightings, and private journal entries while your account remains active.</li>
            <li><strong>Deleted Reports:</strong> Reports you delete are removed from FeatherMap immediately and retained in a soft-deleted state for up to 30 days for accidental-deletion recovery and moderation integrity before permanent removal.</li>
            <li><strong>Permanent Account Deletion:</strong> You can permanently delete your account at any time from your account settings. Deletion permanently removes your profile, authentication account, reports, comments, uploaded photos, saved locations, notifications, feedback, and active sessions.</li>
            <li><strong>Billing Records:</strong> Historical payment and invoice records remain with Stripe as required for tax, accounting, and dispute-resolution obligations.</li>
          </ul>
        </section>

        <section>
          <h2>8. Your Privacy Choices &amp; Rights</h2>
          <ul>
            <li><strong>Attribution Control:</strong> Toggle “Show my name on community activity” off anytime in <em>Account → Edit profile</em> to appear as “FeatherMap member.”</li>
            <li><strong>Email Preferences:</strong> Enable or disable individual email notification categories (comments, confirmations, feedback, moderation, billing) in <em>Account → Edit profile</em>. Critical security alerts remain active to protect your account.</li>
            <li><strong>Access, Correction &amp; Deletion:</strong> Update your profile directly in the app, delete individual reports or your entire account, or contact <a href="mailto:support@feather-map.com">support@feather-map.com</a> for assistance with privacy requests under applicable laws (such as CCPA/CPRA or GDPR).</li>
          </ul>
        </section>

        <section>
          <h2>9. Children’s Privacy</h2>
          <p>
            FeatherMap is not directed to children under 13 (or under 16 where required by local law), and we do not
            knowingly collect personal information from children. If you believe a child has provided personal data to us,
            contact <a href="mailto:support@feather-map.com">support@feather-map.com</a> and we will promptly delete it.
          </p>
        </section>

        <section>
          <h2>10. Policy Updates &amp; Contact</h2>
          <p>
            We may update this Privacy Policy as FeatherMap evolves. We will post any changes on this page with an
            updated effective date and notify users of material changes when appropriate.
          </p>
          <p>
            Questions or privacy requests? Email{" "}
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
