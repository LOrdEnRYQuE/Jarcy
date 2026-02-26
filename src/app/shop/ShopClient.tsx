"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Check } from "lucide-react";
import { Product, ShadeFamily } from "@/lib/data";
import { useCart } from "@/lib/store";

type FilterOption = ShadeFamily | "all";

const FILTERS: { label: string; value: FilterOption }[] = [
  { label: "All", value: "all" },
  { label: "Clear", value: "clear" },
  { label: "Rose", value: "rose" },
  { label: "Peach", value: "peach" },
  { label: "Mocha", value: "mocha" },
];

const FINISH_COLORS: Record<string, string> = {
  glass: "Glass Finish",
  sheer: "Sheer Tint",
  buildable: "Buildable Depth",
};

export default function ShopClient({ products }: { products: Product[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const { addItem, showToast } = useCart();

  const filtered =
    activeFilter === "all"
      ? products
      : products.filter((p) => p.shade_family === activeFilter);

  function handleQuickAdd(product: Product) {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setJustAdded(product.id);
    showToast(`${product.name} added to cart`, "success");
    setTimeout(() => setJustAdded(null), 1800);
  }

  return (
    <div className="max-w-7xl mx-auto px-8 md:px-16 py-12">
      {/* Sticky Filter Bar */}
      <div className="sticky top-20 z-40 mb-12 py-4 bg-cream/80 backdrop-blur-md border-b border-ink/5 translate-y-px">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-ink/40 mr-2">
              Filter:
            </span>
            {FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-5 py-2 text-[10px] uppercase tracking-[0.2em] font-bold border transition-all duration-300 cursor-pointer ${
                  activeFilter === f.value
                    ? "bg-ink text-cream border-ink"
                    : "bg-transparent text-ink border-ink/10 hover:border-ink/40"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <span className="text-[10px] text-ink/40 tracking-[0.3em] uppercase font-bold">
            {filtered.length} shade{filtered.length !== 1 ? "s" : ""} available
          </span>
        </div>
      </div>

      {/* Product Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((product, i) => (
            <motion.article
              key={product.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group relative flex flex-col"
            >
              {/* Image tile with Swirl Preview */}
              <Link href={`/product/${product.slug}`} className="block relative aspect-3/4 w-full overflow-hidden mb-6 bg-stone-100">
                {/* Primary Render */}
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-8 transform group-hover:scale-105 group-hover:opacity-0 transition-all duration-700 ease-in-out"
                />
                
                {/* Swirl Preview on Hover */}
                <Image
                  src={product.swirl}
                  alt={`${product.name} texture`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover opacity-0 group-hover:opacity-100 scale-110 group-hover:scale-100 transition-all duration-700 ease-in-out mix-blend-multiply"
                />

                {/* Glassy reflection overlay */}
                <div className="absolute inset-0 bg-linear-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Shade swatch badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full shadow-sm border border-white/50"
                    style={{ backgroundColor: product.color }}
                  />
                </div>
              </Link>

              {/* Info + Quick Add */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <Link href={`/product/${product.slug}`} className="flex-1">
                    <h2 className="text-sm font-display uppercase tracking-tight leading-tight hover:text-gold transition-colors inline-block text-ink">
                      {product.name}
                    </h2>
                    <p className="text-[10px] text-ink/40 uppercase tracking-widest mt-1 font-bold">
                      {FINISH_COLORS[product.finish]}
                    </p>
                  </Link>
                  <span className="text-sm font-bold opacity-80">${product.price}</span>
                </div>

                <div className="flex items-center justify-between gap-4 mt-2">
                  <p className="text-xs text-ink/50 leading-relaxed line-clamp-1 italic">
                    {product.undertone} undertone
                  </p>

                  <button
                    onClick={() => handleQuickAdd(product)}
                    aria-label={`Add ${product.name} to cart`}
                    className={`h-10 px-4 flex items-center justify-center border text-[10px] uppercase font-bold tracking-widest transition-all duration-300 cursor-pointer ${
                      justAdded === product.id
                        ? "bg-ink text-cream border-ink"
                        : "bg-transparent text-ink border-ink/10 hover:border-ink hover:bg-gold hover:text-ink"
                    }`}
                  >
                    {justAdded === product.id ? (
                      <span className="flex items-center gap-2">
                        <Check size={12} strokeWidth={3} />
                        Added
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <ShoppingBag size={12} strokeWidth={2} />
                        Quick Add
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="py-24 text-center">
          <p className="text-ink/40 uppercase tracking-widest text-sm">
            No shades found.
          </p>
        </div>
      )}
    </div>
  );
}
