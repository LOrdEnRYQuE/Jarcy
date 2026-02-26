import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "JARCY Terms & Conditions. Please read our terms of service before placing an order.",
};

export default function TermsPage() {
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
          Terms &amp; Conditions
        </h1>
        <p className="text-xs text-ink/40 uppercase tracking-widest mb-12">
          Last updated: February 2026
        </p>

        <div className="prose-luxury space-y-10 text-sm text-ink/70 leading-relaxed">
          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              1. Agreement to Terms
            </h2>
            <p>
              By accessing or placing an order through jarcy.co (&ldquo;the Site&rdquo;), you agree to
              be bound by these Terms and Conditions and our Privacy Policy. If you do not
              agree, please do not use the Site.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              2. Products & Pricing
            </h2>
            <p>
              All prices are listed in USD and include applicable taxes unless otherwise
              stated. Prices are subject to change without notice. We reserve the right to
              modify or discontinue products at any time.
            </p>
            <p className="mt-3">
              Product images are representative and may vary slightly from the final product
              due to screen calibration and batch variations.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              3. Orders & Payment
            </h2>
            <p>
              Orders are subject to acceptance and availability. We may refuse or cancel any
              order at our discretion. Payment is processed securely via Stripe. We accept
              major credit cards, Apple Pay, and Google Pay.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              4. Shipping & Delivery
            </h2>
            <p>
              Orders are processed within 2–3 business days. Delivery times vary by
              destination. We are not responsible for delays caused by customs, carriers, or
              force majeure events. See our{" "}
              <Link href="/shipping" className="underline hover:text-gold transition-colors">
                Shipping Policy
              </Link>{" "}
              for full details.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              5. Returns & Refunds
            </h2>
            <p>
              We accept returns within 30 days of delivery for unopened products in original
              condition. See our{" "}
              <Link href="/returns" className="underline hover:text-gold transition-colors">
                Returns Policy
              </Link>{" "}
              for full details.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              6. Intellectual Property
            </h2>
            <p>
              All content on this Site — including text, images, branding, and product
              formulations — is the exclusive property of JARCY and protected by applicable
              intellectual property laws. Reproduction without written consent is prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              7. Limitation of Liability
            </h2>
            <p>
              JARCY is not liable for any indirect, incidental, or consequential damages
              arising from the use of our products or Site. Our liability is limited to the
              purchase price of the product in question.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              8. Governing Law
            </h2>
            <p>
              These Terms are governed by the laws of Germany. Any disputes shall be subject
              to the exclusive jurisdiction of the courts of Berlin, Germany.
            </p>
          </section>

          <section>
            <h2 className="text-base font-display uppercase tracking-tight text-ink mb-4">
              9. Contact
            </h2>
            <p>
              For legal enquiries, please contact:{" "}
              <a
                href="mailto:legal@jarcy.co"
                className="underline hover:text-gold transition-colors"
              >
                legal@jarcy.co
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
