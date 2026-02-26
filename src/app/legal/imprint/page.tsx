import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Imprint",
  description: "Legal imprint / Impressum for JARCY Lip Oil Collection.",
};

export default function ImprintPage() {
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
          Imprint
        </h1>
        <p className="text-xs text-ink/40 uppercase tracking-widest mb-12">
          Impressum · Legal Notice
        </p>

        <div className="space-y-10 text-sm text-ink/70 leading-relaxed">
          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              Information according to § 5 TMG
            </h2>
            <address className="not-italic space-y-1">
              <p className="font-bold text-ink">JARCY Beauty GmbH</p>
              <p>Musterstraße 1</p>
              <p>10115 Berlin, Germany</p>
            </address>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              Represented by
            </h2>
            <p>Managing Director: [Name Placeholder]</p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              Contact
            </h2>
            <p>
              Email:{" "}
              <a
                href="mailto:legal@jarcy.co"
                className="underline hover:text-gold transition-colors"
              >
                legal@jarcy.co
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              Register Entry
            </h2>
            <p>Registered in the Commercial Register.</p>
            <p>Registry Court: Amtsgericht Berlin-Charlottenburg</p>
            <p>Registration Number: HRB [Placeholder]</p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              VAT ID
            </h2>
            <p>
              VAT identification number according to § 27a Umsatzsteuergesetz:{" "}
              DE[Placeholder]
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              EU Online Dispute Resolution (ODR)
            </h2>
            <p>
              The European Commission provides a platform for online dispute resolution
              (OS):{" "}
              <a
                href="https://ec.europa.eu/consumers/odr"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-gold transition-colors"
              >
                https://ec.europa.eu/consumers/odr
              </a>
            </p>
            <p className="mt-3">
              We are not obligated or willing to participate in dispute settlement procedures
              before a consumer arbitration board.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              Liability for Content
            </h2>
            <p>
              As a service provider, we are responsible for our own content on these pages
              in accordance with general law pursuant to § 7 para. 1 TMG. According to
              §§ 8 to 10 TMG, we are not obligated to monitor transmitted or stored
              third-party information.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              Liability for Links
            </h2>
            <p>
              Our offer contains links to external websites of third parties, on whose
              contents we have no influence. Therefore, we cannot assume any liability for
              these external contents. The respective provider or operator of the pages is
              always responsible for their content.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              Copyright
            </h2>
            <p>
              The contents and works created by the site operators on these pages are
              subject to German copyright law. Duplication, processing, distribution, or any
              form of commercialization of such material beyond the scope of the copyright
              law requires the prior written consent of its respective author or creator.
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
              href="/legal/privacy"
              className="text-xs uppercase tracking-widest font-bold text-ink/40 hover:text-gold transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
