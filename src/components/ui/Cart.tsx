"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ShoppingBag, Minus, Plus, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/store";
import { checkout } from "@/lib/stripe";

export default function Cart() {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const { items, removeItem, updateQuantity, subtotal, itemCount, isCartOpen, setIsCartOpen } = useCart();

  return (
    <>
      {/* Floating cart button — only visible when cart is NOT open */}
      <AnimatePresence>
        {!isCartOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open cart, ${itemCount} item${itemCount !== 1 ? "s" : ""}`}
            className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-ink text-cream flex items-center justify-center shadow-2xl hover:bg-gold hover:text-ink transition-colors cursor-pointer border-none"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-gold text-ink text-[9px] flex items-center justify-center font-bold rounded-full">
                {itemCount}
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-ink/30 backdrop-blur-sm z-80 cursor-pointer"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-cream z-80 flex flex-col"
            >
              {/* Header */}
              <div className="flex justify-between items-center px-8 py-6 border-b border-ink/10">
                <div>
                  <h2 className="text-lg font-display uppercase tracking-tighter text-ink">
                    Your Cart
                  </h2>
                  <p className="text-[10px] uppercase tracking-widest text-ink/40 mt-0.5">
                    {itemCount} item{itemCount !== 1 ? "s" : ""}
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Close cart"
                  className="w-9 h-9 flex items-center justify-center hover:bg-ink/5 transition-colors cursor-pointer bg-transparent border-none text-ink"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-8 py-6">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center gap-6 text-center">
                    <ShoppingBag size={40} strokeWidth={1} className="text-ink/20" />
                    <div>
                      <p className="text-sm font-bold uppercase tracking-tight text-ink/30 mb-1">
                        Your collection is empty
                      </p>
                      <p className="text-xs text-ink/25 uppercase tracking-widest">
                        Discover the collection
                      </p>
                    </div>
                    <Link
                      href="/shop"
                      onClick={() => setIsCartOpen(false)}
                      className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-ink hover:text-gold transition-colors group"
                    >
                      Shop All Lip Oils
                      <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <AnimatePresence>
                      {items.map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
                          className="flex gap-4 items-center py-4 border-b border-ink/8 last:border-0"
                        >
                          {/* Thumbnail */}
                          <div className="relative w-18 h-18 shrink-0 bg-silver/20">
                            <Image
                              src={item.image}
                              alt={item.name}
                              width={72}
                              height={72}
                              className="object-contain p-2 w-full h-full"
                            />
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-xs font-bold uppercase tracking-tight text-ink truncate">
                              {item.name}
                            </h3>
                            <p className="text-[10px] text-ink/40 uppercase tracking-widest mt-0.5">
                              Lip Oil
                            </p>

                            {/* Qty controls */}
                            <div className="flex items-center gap-3 mt-3">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                aria-label="Decrease quantity"
                                className="w-6 h-6 flex items-center justify-center border border-ink/20 hover:border-ink hover:bg-ink hover:text-cream transition-colors cursor-pointer bg-transparent text-ink"
                              >
                                <Minus size={10} strokeWidth={2} />
                              </button>
                              <span className="text-xs font-bold text-ink w-4 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                aria-label="Increase quantity"
                                className="w-6 h-6 flex items-center justify-center border border-ink/20 hover:border-ink hover:bg-ink hover:text-cream transition-colors cursor-pointer bg-transparent text-ink"
                              >
                                <Plus size={10} strokeWidth={2} />
                              </button>
                            </div>
                          </div>

                          {/* Price + Remove */}
                          <div className="text-right shrink-0">
                            <p className="text-sm font-bold text-ink">
                              £{(item.price * item.quantity).toFixed(2)}
                            </p>
                            <button
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[10px] uppercase tracking-widest text-ink/30 hover:text-gold transition-colors mt-2 cursor-pointer bg-transparent border-none"
                            >
                              Remove
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="px-8 py-6 border-t border-ink/10">
                  {/* Free shipping threshold */}
                  <div className="mb-6">
                    <div className="flex justify-between items-end mb-2">
                       <p className="text-[10px] uppercase tracking-widest text-ink/40">
                         {subtotal < 50 ? `Add £${(50 - subtotal).toFixed(2)} for free shipping` : "You qualify for free shipping"}
                       </p>
                       <p className="text-[10px] font-bold text-ink/60">
                         {Math.min(100, Math.round((subtotal / 50) * 100))}%
                       </p>
                    </div>
                    <div className="h-1 w-full bg-ink/5 relative overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, (subtotal / 50) * 100)}%` }}
                        className={`h-full transition-colors duration-500 ${subtotal >= 50 ? "bg-gold" : "bg-ink/30"}`}
                      />
                    </div>
                  </div>

                  <div className="flex justify-between text-xs uppercase tracking-widest mb-4">
                    <span className="text-ink/50">Subtotal</span>
                    <span className="font-bold text-ink">£{subtotal.toFixed(2)}</span>
                  </div>
                  <p className="text-[10px] text-ink/30 uppercase tracking-widest mb-5 text-center">
                    Taxes &amp; shipping calculated at checkout
                  </p>

                  <button
                    disabled={isCheckingOut}
                    onClick={async () => {
                      setIsCheckingOut(true);
                      try {
                        await checkout(items);
                      } finally {
                        setIsCheckingOut(false);
                      }
                    }}
                    className="w-full py-4 bg-ink text-cream text-xs font-bold uppercase tracking-widest hover:bg-gold hover:text-ink transition-colors disabled:opacity-30 cursor-pointer border-none flex items-center justify-center gap-2 relative"
                  >
                    <span className={isCheckingOut ? "opacity-0" : ""}>
                      Checkout — £{subtotal.toFixed(2)}
                    </span>
                    {isCheckingOut && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      </div>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
