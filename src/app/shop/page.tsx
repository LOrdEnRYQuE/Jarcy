"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/lib/data";
import ShopClient from "@/app/shop/ShopClient";

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      {/* Collection Header */}
      <section className="relative pt-44 pb-20 px-8 md:px-16 border-b border-ink/10 overflow-hidden">
        {/* Immersive background fragment */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 0.1, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute -top-20 -right-20 w-[60vw] h-[60vw]"
          >
            <Image
              src="/assets/brand/jarcy_macro_swirl.png"
              alt=""
              fill
              className="object-cover rounded-full grayscale mix-blend-multiply"
            />
          </motion.div>
          <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-transparent to-cream" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/50 mb-6 flex items-center gap-4">
              <span className="w-8 h-px bg-ink/20" />
              The Collection
            </p>
            <h1 className="text-6xl md:text-9xl font-display tracking-tighter uppercase leading-[0.8] mb-8">
              Architectural<br />
              <span className="text-gold">Shine</span>
            </h1>
            <p className="text-base md:text-xl text-ink/60 max-w-sm leading-relaxed font-light">
              Four architectural glass finishes. One effortless ritual. Engineered for reflective depth and deep botanical nourishment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive filtered grid — client component */}
      <ShopClient products={PRODUCTS} />
    </main>
  );
}
