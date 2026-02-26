import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story | JARCY",
  description:
    "The story behind JARCY. Effortless luxury, architectural beauty, and a belief that your lips deserve the highest standards.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      {/* Hero */}
      <section className="relative h-[70vh] w-full overflow-hidden flex items-end">
        <div className="absolute inset-0">
          <Image
            src="/assets/brand/jarcy-effortles-luxury.png"
            alt="JARCY brand editorial"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/20 to-transparent" />
        </div>
        <div className="relative z-10 px-8 md:px-24 pb-16 text-cream">
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-silver mb-4">
            The Story
          </p>
          <h1 className="text-5xl md:text-8xl font-display uppercase tracking-tighter leading-none">
            Effortless<br />Luxury.
          </h1>
        </div>
      </section>

      {/* Section 1: Brand Manifesto */}
      <section className="max-w-7xl mx-auto px-8 md:px-24 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <div className="gold-rule mb-8" />
          <h2 className="text-3xl md:text-5xl font-display uppercase tracking-tighter mb-8 leading-tight">
            We Believe<br />Beauty Shouldn&apos;t<br />Be Complicated.
          </h2>
          <p className="text-base text-ink/60 leading-relaxed mb-6 max-w-prose">
            JARCY was born from a single observation: the most luxurious beauty products 
            feel effortless. No fuss, no compromise. Just a clean, glass-like finish that 
            transforms your lips in seconds.
          </p>
          <p className="text-base text-ink/60 leading-relaxed max-w-prose">
            We spent two years formulating alongside cosmetic chemists to create a 
            high-viscosity botanical oil blend that delivers reflective, architectural 
            shine without ever feeling sticky. That&apos;s the JARCY standard.
          </p>
        </div>

        <div className="relative aspect-4/5 w-full">
          <Image
            src="/assets/brand/jarcy_glossy_peach-tinted-lips.png"
            alt="Glass finish on lips"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="lazy"
            className="object-cover"
          />
        </div>
      </section>

      {/* Section 2: Values Grid */}
      <section className="bg-ink text-cream py-24 px-8 md:px-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display uppercase tracking-tighter mb-16 text-center">
            Our Principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                number: "01",
                title: "Botanical First",
                body: "Every formula begins with pharmaceutical-grade botanical oils — no fillers, no synthetic waxes. The purity of ingredients is non-negotiable.",
              },
              {
                number: "02",
                title: "Vegan & Cruelty-Free",
                body: "100% vegan formulas and PETA-certified cruelty-free across every product. We believe extraordinary beauty and ethical production are inseparable.",
              },
              {
                number: "03",
                title: "Architectural Glass Finish",
                body: "Our proprietary high-viscosity oil blend creates a liquid-glass effect that reflects light uniformly, giving lips a dimensional, architectural glow.",
              },
            ].map(({ number, title, body }) => (
              <div key={number} className="border-t border-silver/20 pt-8">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold mb-4 block">
                  {number}
                </span>
                <h3 className="text-xl font-display uppercase tracking-tighter mb-4">{title}</h3>
                <p className="text-sm text-cream/60 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: The Edit */}
      <section className="max-w-7xl mx-auto px-8 md:px-24 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square w-full">
            <Image
              src="/assets/brand/jarcy-multi.png"
              alt="JARCY full collection"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="object-cover"
            />
          </div>
          <div>
            <div className="gold-rule mb-8" />
            <h2 className="text-3xl md:text-5xl font-display uppercase tracking-tighter mb-8 leading-tight">
              Four Shades.<br />Infinite<br />Expression.
            </h2>
            <p className="text-base text-ink/60 leading-relaxed mb-10 max-w-prose">
              The JARCY collection is intentionally tight. Four signature shades, each 
              formulated to complement every skin tone, built around our glass-finish 
              technology. No filler SKUs. Every shade earns its place.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-3 px-8 py-4 bg-ink text-cream text-xs uppercase tracking-widest font-bold hover:bg-charcoal transition-colors"
            >
              Explore the Collection →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
