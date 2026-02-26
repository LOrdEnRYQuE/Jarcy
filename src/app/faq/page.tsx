import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about JARCY Lip Oil — formula, application, shipping, and more.",
};

const FAQ_ITEMS = [
  {
    category: "Formula",
    items: [
      {
        q: "Is JARCY vegan and cruelty-free?",
        a: "Yes. Our entire collection is 100% vegan and PETA-certified cruelty-free. High-performance beauty, zero compromise.",
      },
      {
        q: "Does it feel sticky?",
        a: "Absolutely not. The high-viscosity botanical oil architecture specifically avoids the tacky, sticky feel of traditional glosses. It sits on the lips like a plush serum.",
      },
      {
        q: "How long does the gloss last?",
        a: "Expect 4–6 hours of continuous hydration and visible glass-like shine before needing to reapply. The botanical oils continue conditioning even after reapplication.",
      },
      {
        q: "Is it safe for sensitive lips?",
        a: "Yes. Our formula is free from parabens, sulphates, artificial fragrance, and known irritants. We recommend patch testing if you have specific oil sensitivities.",
      },
    ],
  },
  {
    category: "Application",
    items: [
      {
        q: "Can I layer it over lipstick?",
        a: "Absolutely. The Glass formula layers beautifully over any lipstick or liner to add dimension and a reflective glass finish without shifting colour underneath.",
      },
      {
        q: "How do I use the doe-foot applicator?",
        a: "Apply from the centre of your lips outward. Blend with a fingertip for a diffused effect, or leave as-is for a more defined glass look. Less is more on the first pass.",
      },
    ],
  },
  {
    category: "Orders & Shipping",
    items: [
      {
        q: "How long does shipping take?",
        a: "Orders are processed within 2–3 business days. Standard delivery takes 3–7 business days within the EU, and 7–14 days internationally. See our Shipping Policy for full details.",
      },
      {
        q: "Can I return or exchange a product?",
        a: "Yes. We accept returns within 30 days of delivery for unopened products in original condition. See our Returns Policy for the full process.",
      },
      {
        q: "When will out-of-stock shades return?",
        a: "We produce in small batches to ensure quality. Join our newsletter to receive early access notifications for all restocks.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-cream text-ink pt-36 pb-24 px-8 md:px-24">
      <div className="max-w-2xl mx-auto">
        <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/40 mb-4">
          Help Centre
        </p>
        <h1 className="text-5xl md:text-7xl font-display uppercase tracking-tighter leading-none mb-12">
          FAQ
        </h1>

        <div className="space-y-16">
          {FAQ_ITEMS.map(({ category, items }) => (
            <section key={category}>
              <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold mb-6 border-b border-ink/10 pb-4">
                {category}
              </h2>
              <div className="space-y-8">
                {items.map(({ q, a }) => (
                  <div key={q}>
                    <h3 className="text-sm font-bold uppercase tracking-tight text-ink mb-2">
                      {q}
                    </h3>
                    <p className="text-sm text-ink/60 leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-20 border-t border-ink/10 pt-10">
          <p className="text-sm text-ink/50 leading-relaxed mb-4">
            Can&apos;t find what you&apos;re looking for?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-ink hover:text-gold transition-colors"
          >
            Contact Us &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
