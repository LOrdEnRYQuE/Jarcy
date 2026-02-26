"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ArrowLeft, Shield, RotateCcw, Truck, ChevronDown } from "lucide-react";
import { Product } from "@/lib/data";
import { useCart } from "@/lib/store";

interface Props {
  product: Product;
  relatedProducts: Product[];
}

const FINISH_LABEL: Record<string, string> = {
  glass: "Glass Finish",
  sheer: "Sheer Tint",
  buildable: "Buildable Depth",
};

const UNDERTONE_LABEL: Record<string, string> = {
  warm: "Warm Undertone",
  cool: "Cool Undertone",
  neutral: "Neutral Undertone",
};

export default function PDPClient({ product, relatedProducts }: Props) {
  const { addItem, showToast } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>("benefits");

  function handleAddToCart() {
    setIsAdding(true);
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    }, quantity);
    showToast(`${product.name} added to cart`, "success");
    setTimeout(() => setIsAdding(false), 1500);
  }

  const toggleSection = (key: string) => {
    setExpandedSection(expandedSection === key ? null : key);
  };

  return (
    <main className="min-h-screen bg-cream text-ink">
      {/* Breadcrumb */}
      <div className="px-8 md:px-16 pt-28 pb-6">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-ink/40 hover:text-ink transition-colors"
        >
          <ArrowLeft size={14} />
          All Lip Oils
        </Link>
      </div>

      {/* Main PDP Grid */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* ── Left: Gallery ── */}
          <div className="flex flex-col gap-4">
            {/* Main image */}
            <motion.div
              key={activeImage}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="relative aspect-square w-full overflow-hidden"
              style={{ backgroundColor: product.background }}
            >
              <Image
                src={product.images[activeImage].src}
                alt={product.images[activeImage].alt}
                fill
                priority={true}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-12"
              />
            </motion.div>

            {/* Thumbnail strip */}
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  aria-label={img.alt}
                  className={`relative flex-1 aspect-square overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                    activeImage === i ? "border-ink" : "border-transparent opacity-50 hover:opacity-80"
                  }`}
                  style={{ backgroundColor: product.background }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 15vw, 10vw"
                    loading="lazy"
                    className="object-contain p-3"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ── Right: Buy Box ── */}
          <div className="flex flex-col">
            {/* Shade family + finish tags */}
            <div className="flex items-center gap-3 mb-4">
              <span
                className="w-5 h-5 rounded-full border border-ink/10 shadow-sm"
                style={{ backgroundColor: product.color }}
              />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-ink/50">
                {FINISH_LABEL[product.finish]} · {UNDERTONE_LABEL[product.undertone]}
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-display uppercase tracking-tighter leading-none mb-3">
              {product.name}
            </h1>

            <p className="text-base text-ink/60 leading-relaxed mb-6 max-w-sm">
              {product.description}
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-2xl font-bold">${product.price}.00</span>
              <span className="text-xs uppercase tracking-widest font-bold text-ink/40">
                {product.currency} · Tax included
              </span>
            </div>

            {/* Quantity selector */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-xs uppercase tracking-widest font-bold text-ink/50">Qty</span>
              <div className="flex items-center border border-ink/20">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 flex items-center justify-center text-ink/60 hover:bg-ink hover:text-cream transition-colors cursor-pointer text-lg leading-none"
                >
                  −
                </button>
                <span className="w-10 h-10 flex items-center justify-center text-sm font-bold border-x border-ink/20">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-10 flex items-center justify-center text-ink/60 hover:bg-ink hover:text-cream transition-colors cursor-pointer text-lg leading-none"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart CTA */}
            <button
              onClick={handleAddToCart}
              aria-label="Add to cart"
              disabled={isAdding}
              className={`w-full py-4 flex items-center justify-center gap-3 text-sm uppercase tracking-widest font-bold border-2 transition-all duration-300 cursor-pointer ${
                isAdding
                  ? "bg-ink text-cream border-ink scale-[0.98]"
                  : "bg-transparent text-ink border-ink hover:bg-ink hover:text-cream"
              }`}
            >
              <ShoppingBag size={16} strokeWidth={1.5} />
              {isAdding ? "Added to Cart ✓" : "Add to Cart"}
            </button>

            {/* Trust signals */}
            <div className="mt-6 grid grid-cols-3 gap-4 text-center border-y border-ink/10 py-5">
              {[
                { icon: Truck, label: "Free over $50" },
                { icon: RotateCcw, label: "30-day returns" },
                { icon: Shield, label: "Secure checkout" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2">
                  <Icon size={16} strokeWidth={1.5} className="text-ink/40" />
                  <span className="text-[10px] uppercase tracking-widest font-bold text-ink/40">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* "What it feels like" */}
            <div className="mt-8 p-6 bg-ink text-cream">
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-silver mb-3">
                What it feels like
              </p>
              <p className="text-sm leading-relaxed text-cream/80">
                &ldquo;{product.short_description} The formula absorbs instantly, leaving lips soft, luminous, and glass-like&mdash;all day.&rdquo;
              </p>
            </div>

            {/* Accordion Sections */}
            <div className="mt-8 divide-y divide-ink/10">
              {[
                {
                  key: "benefits",
                  title: "Benefits",
                  content: (
                    <ul className="space-y-2">
                      {product.benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-ink/70">
                          <span className="w-1.5 h-1.5 mt-2 rounded-full bg-gold shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  ),
                },
                {
                  key: "ingredients",
                  title: "Ingredients",
                  content: (
                    <p className="text-xs text-ink/60 leading-relaxed">{product.ingredients}</p>
                  ),
                },
                {
                  key: "how",
                  title: "How to Use",
                  content: (
                    <ol className="space-y-2 text-sm text-ink/70 list-none">
                      <li className="flex items-start gap-3">
                        <span className="text-[10px] font-bold text-gold mt-0.5">01</span>
                        Apply directly from the doe-foot applicator, starting from the centre of the lips.
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-[10px] font-bold text-gold mt-0.5">02</span>
                        Blend outward with your fingertip for a diffused, natural-looking glass finish.
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-[10px] font-bold text-gold mt-0.5">03</span>
                        Layer for deeper colour payoff. Reapply as desired throughout the day.
                      </li>
                    </ol>
                  ),
                },
              ].map(({ key, title, content }) => (
                <div key={key}>
                  <button
                    onClick={() => toggleSection(key)}
                    aria-expanded={expandedSection === key}
                    className="w-full flex items-center justify-between py-4 text-left cursor-pointer bg-transparent border-none"
                  >
                    <span className="text-xs uppercase tracking-widest font-bold">{title}</span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-300 text-ink/40 ${
                        expandedSection === key ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {expandedSection === key && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5">{content}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Reviews: The Jarcy Experience ── */}
        <section className="mt-40 pt-16 border-t border-ink/10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/40 mb-4">
              Community Voices
            </p>
            <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter leading-none mb-20">
              The Jarcy Experience
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-left">
              {[
                {
                  quote: "Finally, a lip oil that actually feels like a treatment. The glass finish is unreal—it doesn't sit on the lips, it melts into them.",
                  author: "Elena R.",
                  location: "London",
                  shade: product.name
                },
                {
                  quote: "I've tried every luxury brand. Jarcy is the only one that maintains that mirror-shine without an ounce of stickiness. It's structural perfection.",
                  author: "Marcus T.",
                  location: "New York",
                  shade: "Collection Native"
                }
              ].map((review, i) => (
                <div key={i} className="space-y-6">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span key={s} className="w-2.5 h-2.5 rounded-full bg-gold" />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl font-display italic leading-snug text-ink">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-ink">
                      {review.author} &mdash; {review.location}
                    </p>
                    <p className="text-[10px] uppercase tracking-widest text-gold font-bold mt-1">
                      Verified Purchase &bull; {review.shade}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Cross-sell: Pair With ── */}
        {relatedProducts.length > 0 && (
          <div className="mt-40 border-t border-ink/10 pt-16">
            <div className="flex items-baseline justify-between mb-10">
              <h2 className="text-2xl md:text-4xl font-display uppercase tracking-tighter">
                Pair With
              </h2>
              <Link
                href="/shop"
                className="text-xs uppercase tracking-widest font-bold text-ink/40 hover:text-ink transition-colors"
              >
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <Link key={p.slug} href={`/product/${p.slug}`} className="group">
                  <div
                    className="relative aspect-square w-full overflow-hidden mb-4"
                    style={{ backgroundColor: p.background }}
                  >
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      loading="lazy"
                      className="object-contain p-8 transform group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-display uppercase tracking-tight group-hover:text-gold transition-colors">
                        {p.name}
                      </p>
                      <p className="text-xs text-ink/50 mt-1">{p.short_description}</p>
                    </div>
                    <span className="text-sm font-bold">${p.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
