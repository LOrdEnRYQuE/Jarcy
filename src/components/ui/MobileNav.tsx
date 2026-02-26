"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { X, Instagram, ArrowRight } from "lucide-react";
import { useEffect } from "react";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: "/", label: "Home", subtitle: "Signature Experience" },
  { href: "/shop", label: "Shop All", subtitle: "Full Collection" },
  { href: "/about", label: "Our Story", subtitle: "Brand Ethos" },
  { href: "/account", label: "Account", subtitle: "Orders & Rewards" },
  { href: "/faq", label: "Help & FAQ", subtitle: "Support Concierge" },
];

export default function MobileNav({ isOpen, onClose, cartCount, onOpenCart }: MobileNavProps) {
  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-100 bg-cream"
        >
          {/* Header */}
          <div className="flex justify-between items-center px-8 py-6">
            <Link
              href="/"
              onClick={onClose}
              className="text-2xl font-display font-black tracking-tighter text-ink"
            >
              JARCY
            </Link>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="w-10 h-10 flex items-center justify-center text-ink cursor-pointer bg-transparent border-none"
            >
              <X size={24} strokeWidth={1.5} />
            </button>
          </div>

          {/* Links */}
          <nav className="px-8 mt-12 flex flex-col gap-6">
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="group flex items-end justify-between border-b border-ink/5 pb-4"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-ink/30 block mb-1">
                      {link.subtitle}
                    </span>
                    <span className="text-4xl font-display uppercase tracking-tighter text-ink group-hover:text-gold transition-colors">
                      {link.label}
                    </span>
                  </div>
                  <ArrowRight size={20} className="text-ink/10 group-hover:text-gold transition-colors mb-2" />
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Footer CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-12 left-0 w-full px-8 flex flex-col gap-8"
          >
            <button
              onClick={() => {
                onClose();
                onOpenCart();
              }}
              className="w-full py-5 bg-ink text-cream text-[10px] uppercase tracking-[.2em] font-bold flex justify-between items-center px-8"
            >
              <span>View Your Cart</span>
              <span>({cartCount})</span>
            </button>

            <div className="flex justify-between items-center">
              <div className="flex gap-4">
                <a href="#" className="text-ink/40 hover:text-gold transition-colors">
                  <Instagram size={18} strokeWidth={1.5} />
                </a>
                <span className="text-ink/40">/</span>
                <span className="text-[10px] uppercase tracking-widest text-ink/30 font-bold">TikTok</span>
              </div>
              <span className="text-[9px] uppercase tracking-widest text-ink/20">© 2026 JARCY</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
