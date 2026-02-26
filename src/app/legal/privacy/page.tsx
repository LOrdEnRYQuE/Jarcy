import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "JARCY Privacy Policy. How we collect, use, and protect your personal data.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-cream text-ink pt-36 pb-24 px-8 md:px-24">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="text-[10px] uppercase tracking-widest font-bold text-ink/40 hover:text-ink transition-colors inline-block mb-10"
        >
          ← Back to Home
        </Link>

        <h1 className="text-5xl md:text-6xl font-display uppercase tracking-tighter leading-none mb-4">
          Privacy Policy
        </h1>
        <p className="text-xs text-ink/40 uppercase tracking-widest mb-12">
          Last updated: February 2026
        </p>

        <div className="space-y-10 text-sm text-ink/70 leading-relaxed">
          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              1. Who We Are
            </h2>
            <p>
              JARCY Beauty GmbH (&ldquo;JARCY&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) operates the website
              jarcy.co (the &ldquo;Site&rdquo;). This Privacy Policy explains how we collect, use,
              and protect your personal data when you visit the Site or make a purchase.
            </p>
            <p className="mt-3">
              Our data controller contact:{" "}
              <a href="mailto:privacy@jarcy.co" className="underline hover:text-gold transition-colors">
                privacy@jarcy.co
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              2. Data We Collect
            </h2>
            <ul className="space-y-2">
              {[
                "Identity data: name, email address",
                "Transaction data: order details, payment method type (not card numbers — handled by Stripe)",
                "Technical data: IP address, browser type, device, pages visited",
                "Marketing data: preferences, communication opt-ins",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-gold shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              3. Legal Basis for Processing
            </h2>
            <p>We process your data on the following legal grounds:</p>
            <ul className="mt-3 space-y-2">
              {[
                "Contract performance: to process and fulfill your orders",
                "Legitimate interests: to improve our Site, prevent fraud",
                "Consent: for marketing communications (you may withdraw at any time)",
                "Legal obligation: to comply with applicable laws",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-gold shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              4. How We Use Your Data
            </h2>
            <p>
              We use your data to process orders, send order confirmations, respond to
              enquiries, send marketing emails (where consented), improve our Site, and
              comply with legal obligations.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              5. Sharing Your Data
            </h2>
            <p>
              We share data with: Stripe (payment processing), our shipping and logistics
              partners, and analytics services. We do not sell your personal data to third
              parties. All processors are bound by data processing agreements.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              6. Cookies
            </h2>
            <p>
              We use essential cookies required for site operation (e.g., cart state) and
              optional analytics cookies. You may control cookie preferences via your browser
              settings. We do not use third-party advertising cookies.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              7. Data Retention
            </h2>
            <p>
              We retain personal data for as long as necessary to provide our services,
              comply with legal obligations (typically 7 years for financial records), and
              resolve disputes. Marketing data is retained until you unsubscribe.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              8. Your Rights (GDPR)
            </h2>
            <p>Under the GDPR, you have the right to:</p>
            <ul className="mt-3 space-y-2">
              {[
                "Access your personal data",
                "Rectify inaccurate data",
                "Request erasure (&ldquo;right to be forgotten&rdquo;)",
                "Restrict or object to processing",
                "Data portability",
                "Withdraw consent at any time",
                "Lodge a complaint with your supervisory authority",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-gold shrink-0" />
                  <span dangerouslySetInnerHTML={{ __html: item }} />
                </li>
              ))}
            </ul>
            <p className="mt-4">
              To exercise your rights, contact:{" "}
              <a href="mailto:privacy@jarcy.co" className="underline hover:text-gold transition-colors">
                privacy@jarcy.co
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              9. Changes to this Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be posted on
              this page with an updated revision date. Continued use of the Site constitutes
              acceptance of the updated policy.
            </p>
          </section>
        </div>

        <div className="mt-12 border-t border-ink/10 pt-8">
          <div className="flex flex-wrap gap-6">
            <Link
              href="/legal/terms"
              className="text-xs uppercase tracking-widest font-bold text-ink/40 hover:text-gold transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/legal/imprint"
              className="text-xs uppercase tracking-widest font-bold text-ink/40 hover:text-gold transition-colors"
            >
              Imprint
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
