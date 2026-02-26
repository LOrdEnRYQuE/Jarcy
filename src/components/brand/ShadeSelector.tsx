"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { PRODUCTS, Product } from "@/lib/data";
import { useCart } from "@/lib/store";

export default function ShadeSelector() {
  const [selectedShade, setSelectedShade] = useState<Product>(PRODUCTS[0]);
  const { addItem, showToast } = useCart();

  const isDark = selectedShade.background === "#1C1917";
  const textClass = isDark ? "text-cream" : "text-ink";
  const mutedClass = isDark ? "text-cream/50" : "text-ink/50";

  return (
    <section
      id="shades"
      className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden transition-colors duration-1000"
      style={{ backgroundColor: selectedShade.background }}
    >
      {/* Immersive Swirl Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedShade.swirl}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.12 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={selectedShade.swirl}
            alt=""
            fill
            sizes="100vw"
            priority={true}
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="container mx-auto px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 py-32">

        {/* Left: Shade Info */}
        <div className="flex-1 space-y-8 text-center md:text-left order-2 md:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedShade.id}
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 40, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              {/* Shade number badge */}
              <p className={`text-[10px] uppercase tracking-[0.4em] font-bold ${mutedClass}`}>
                {String(PRODUCTS.indexOf(selectedShade) + 1).padStart(2, "0")} of {PRODUCTS.length}
              </p>

              <h2 className={`text-7xl md:text-9xl tracking-tighter uppercase leading-none font-display ${textClass}`}>
                {selectedShade.name.split(" ")[0]}<br />
                <span className="opacity-40">{selectedShade.name.split(" ")[1]}</span>
              </h2>

              <p className={`text-base max-w-sm mx-auto md:mx-0 leading-relaxed ${mutedClass}`}>
                {selectedShade.description}
              </p>

              {/* Finish + undertone tags */}
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <span className={`text-[9px] uppercase tracking-[0.3em] font-bold border px-3 py-1 ${isDark ? "border-cream/20 text-cream/40" : "border-ink/15 text-ink/35"}`}>
                  {selectedShade.finish === "glass" ? "Glass Finish" : selectedShade.finish === "sheer" ? "Sheer Tint" : "Buildable Depth"}
                </span>
                <span className={`text-[9px] uppercase tracking-[0.3em] font-bold border px-3 py-1 ${isDark ? "border-cream/20 text-cream/40" : "border-ink/15 text-ink/35"}`}>
                  {selectedShade.undertone} tone
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center md:items-start gap-4">
            <button
              onClick={() => {
                addItem(selectedShade);
                showToast(`${selectedShade.name} added to cart`, "success");
              }}
              className={`flex items-center gap-3 px-10 py-4 text-sm font-bold uppercase tracking-tighter transition-all duration-300 transform hover:scale-105 active:scale-95 border-none cursor-pointer ${
                isDark
                  ? "bg-cream text-ink hover:bg-gold hover:text-ink"
                  : "bg-ink text-cream hover:bg-gold hover:text-ink"
              }`}
            >
              <ShoppingBag size={16} strokeWidth={1.5} />
              Add to Cart — £28
            </button>

            <Link
              href={`/product/${selectedShade.slug}`}
              className={`flex items-center gap-2 text-xs uppercase tracking-widest font-bold transition-all group ${mutedClass} hover:${textClass}`}
            >
              View Shade
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Center: Large Product Render */}
        <div className="flex-1 relative aspect-3/4 w-full max-w-md order-1 md:order-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedShade.image}
              initial={{ y: 80, opacity: 0, rotate: -8 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -80, opacity: 0, rotate: 8 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={selectedShade.image}
                alt={selectedShade.name}
                fill
                priority={true}
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.2)]"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Shade Swatch Picker */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 md:translate-x-0 md:bottom-auto md:right-8 md:top-1/2 md:-translate-y-1/2 flex md:flex-col gap-4 z-20">
          {PRODUCTS.map((shade) => (
            <button
              key={shade.id}
              onClick={() => setSelectedShade(shade)}
              aria-label={`Select ${shade.name}`}
              aria-pressed={selectedShade.id === shade.id}
              className={`group relative w-12 h-12 rounded-full border-2 transition-all duration-300 p-1 cursor-pointer ${
                selectedShade.id === shade.id
                  ? "border-gold scale-125"
                  : "border-transparent opacity-40 hover:opacity-100 hover:scale-110"
              }`}
            >
              <div
                className="w-full h-full rounded-full shadow-inner"
                style={{ backgroundColor: shade.color }}
              />
              <span className={`absolute left-full ml-4 top-1/2 -translate-y-1/2 text-[9px] uppercase font-bold tracking-widest whitespace-nowrap hidden md:group-hover:block ${mutedClass}`}>
                {shade.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Shade counter — bottom left */}
      <div className={`hidden md:block absolute bottom-12 left-8 text-[9px] font-bold uppercase tracking-[0.5em] ${isDark ? "text-cream/20" : "text-ink/20"}`}>
        The Collection
      </div>
    </section>
  );
}
