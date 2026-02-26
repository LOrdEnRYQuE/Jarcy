"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, User } from "lucide-react";
import { useCart } from "@/lib/store";
import MobileNav from "./MobileNav";

export default function Navbar() {
  const pathname = usePathname();
  const { itemCount, setIsCartOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // On home page the nav starts transparent; everywhere else it's always solid
  const isHome = pathname === "/";

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navBg =
    isHome && !scrolled && !mobileOpen
      ? "bg-transparent"
      : "bg-cream/90 backdrop-blur-md shadow-sm";

  const links = [
    { href: "/shop", label: "Shop" },
    { href: "/about", label: "About" },
    { href: "/faq", label: "FAQ" },
  ];

  return (
    <>
      <nav
        className={`fixed ${scrolled ? "top-0" : "top-10"} left-0 w-full z-50 px-8 py-5 flex items-center justify-between transition-all duration-300 ${navBg}`}
      >
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-display font-black tracking-tighter text-ink hover:text-gold transition-colors"
        >
          JARCY
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-xs uppercase tracking-widest font-bold transition-colors hover:text-gold ${
                pathname.startsWith(href) ? "text-gold" : "text-ink"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Cart + Member Actions */}
        <div className="flex items-center gap-6">
          <Link
            href="/account"
            aria-label="Member Dashboard"
            className={`hidden md:flex items-center gap-2 text-xs uppercase tracking-widest font-bold transition-colors hover:text-gold ${
              pathname.startsWith("/account") ? "text-gold" : "text-ink"
            }`}
          >
            <User size={18} strokeWidth={1.5} />
          </Link>

          <button
            onClick={() => setIsCartOpen(true)}
            aria-label={`Cart, ${itemCount} item${itemCount !== 1 ? "s" : ""}`}
            className="relative flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-ink hover:text-gold transition-colors cursor-pointer bg-transparent border-none"
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 flex items-center justify-center bg-gold text-ink text-[9px] font-bold rounded-full">
                {itemCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="md:hidden p-1 bg-transparent border-none cursor-pointer text-ink hover:text-gold transition-colors"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {/* New Animated Mobile Nav */}
      <MobileNav 
        isOpen={mobileOpen} 
        onClose={() => setMobileOpen(false)} 
        cartCount={itemCount}
        onOpenCart={() => setIsCartOpen(true)}
      />
    </>
  );
}
