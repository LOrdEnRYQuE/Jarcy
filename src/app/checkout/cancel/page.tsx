"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { XCircle, ArrowLeft } from "lucide-react";
import { useCart } from "@/lib/store";

export default function CheckoutCancelPage() {
  return (
    <main className="min-h-screen bg-cream text-ink flex items-center justify-center px-8">
      <div className="max-w-md w-full text-center py-24">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.2 }}
          className="w-16 h-16 mx-auto mb-10 flex items-center justify-center"
        >
          <XCircle size={56} strokeWidth={1} className="text-ink/30" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/40 mb-4">
            Payment Cancelled
          </p>
          <h1 className="text-4xl md:text-6xl font-display uppercase tracking-tighter leading-none mb-6">
            No Problem.
          </h1>
          <p className="text-sm text-ink/60 leading-relaxed mb-10 max-w-sm mx-auto">
            Your order was not placed and you have not been charged. Your cart is still
            waiting for you whenever you&apos;re ready.
          </p>

          <div className="space-y-3">
            <button
              onClick={() => useCart.getState().setIsCartOpen(true)}
              className="w-full flex items-center justify-center gap-2 py-4 bg-ink text-cream text-xs uppercase tracking-widest font-bold hover:bg-gold hover:text-ink transition-colors cursor-pointer border-none"
            >
              <ArrowLeft size={12} />
              Return to Cart
            </button>
            <Link
              href="/shop"
              className="w-full flex items-center justify-center py-4 border border-ink/20 text-xs uppercase tracking-widest font-bold text-ink/60 hover:border-ink hover:text-ink transition-colors"
            >
              Browse Collection
            </Link>
          </div>

          <p className="mt-10 text-xs text-ink/30 leading-relaxed">
            Need help? Email us at{" "}
            <a href="mailto:hello@jarcy.co" className="underline hover:text-gold transition-colors">
              hello@jarcy.co
            </a>
          </p>
        </motion.div>

        {/* Decorative */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 pt-10 border-t border-ink/10"
        >
          <div className="gold-rule mb-4" />
          <p className="text-[9px] uppercase tracking-[0.3em] text-ink/30 font-bold">
            JARCY &mdash; Effortless Luxury
          </p>
        </motion.div>
      </div>
    </main>
  );
}
