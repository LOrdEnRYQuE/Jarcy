"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/lib/store";

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart();

  // Clear cart once we land on success
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <main className="min-h-screen bg-cream text-ink flex items-center justify-center px-8">
      <div className="max-w-md w-full text-center py-24">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.2 }}
          className="w-16 h-16 mx-auto mb-10 flex items-center justify-center"
        >
          <CheckCircle size={56} strokeWidth={1} className="text-gold" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/40 mb-4">
            Order Confirmed
          </p>
          <h1 className="text-4xl md:text-6xl font-display uppercase tracking-tighter leading-none mb-6">
            Thank You.
          </h1>
          <p className="text-sm text-ink/60 leading-relaxed mb-10 max-w-sm mx-auto">
            Your order is confirmed. You&apos;ll receive a confirmation email shortly with
            tracking information once your collection ships.
          </p>

          <div className="space-y-3">
            <Link
              href="/account/orders"
              className="w-full flex items-center justify-center gap-2 py-4 bg-ink text-cream text-xs uppercase tracking-widest font-bold hover:bg-gold hover:text-ink transition-colors group"
            >
              View Order Details
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/shop"
              className="w-full flex items-center justify-center py-4 border border-ink/20 text-xs uppercase tracking-widest font-bold text-ink/60 hover:border-ink hover:text-ink transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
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
