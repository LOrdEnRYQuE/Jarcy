"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { href: "/account", label: "Dashboard" },
  { href: "/account/orders", label: "Order History" },
  { href: "/account/rewards", label: "Rewards & Status" },
  { href: "/account/settings", label: "Account Settings" },
];

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-cream text-ink pt-32 px-8 md:px-16 pb-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 lg:gap-24">
        {/* Account Sidebar */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="sticky top-40 space-y-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/40 mb-2">
                Inner Circle
              </p>
              <h1 className="text-4xl lg:text-5xl font-display tracking-tighter text-ink leading-tight">
                My Account
              </h1>
            </div>

            <nav aria-label="Account Navigation" className="flex flex-col gap-2">
              {NAV_ITEMS.map(({ href, label }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`group relative text-xs uppercase tracking-widest font-bold py-3 transition-colors flex items-center gap-4 ${
                      isActive ? "text-gold" : "text-ink/60 hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-nav"
                        className="absolute -left-8 w-1 h-4 bg-gold"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    {label}
                  </Link>
                );
              })}

              <div className="pt-8 border-t border-ink/10 mt-6">
                <button className="text-[10px] uppercase tracking-[0.2em] font-bold text-ink/30 hover:text-rose transition-colors cursor-pointer bg-transparent border-none text-left">
                  Sign Out
                </button>
              </div>
            </nav>

            {/* Support Concierge */}
            <div className="hidden md:block pt-12">
              <p className="text-[9px] uppercase tracking-widest font-bold text-ink/20 mb-4">
                Personal Concierge
              </p>
              <Link
                href="/contact"
                className="text-[11px] font-bold text-ink hover:text-gold transition-colors inline-flex items-center gap-2"
              >
                Request Assistance
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
