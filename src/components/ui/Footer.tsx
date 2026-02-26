"use client";

import Link from "next/link";

const SHOP_LINKS = [
  { href: "/shop", label: "All Lip Oils" },
  { href: "/product/glass", label: "01 Glass" },
  { href: "/product/petal", label: "02 Petal" },
  { href: "/product/nectar", label: "03 Nectar" },
  { href: "/product/mocha", label: "04 Mocha" },
];

const SUPPORT_LINKS = [
  { href: "/faq", label: "FAQ" },
  { href: "/shipping", label: "Shipping" },
  { href: "/returns", label: "Returns" },
  { href: "/contact", label: "Contact" },
];

const BRAND_LINKS = [
  { href: "/about", label: "Our Story" },
  { href: "/legal/terms", label: "Terms" },
  { href: "/legal/privacy", label: "Privacy" },
  { href: "/legal/imprint", label: "Imprint" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream border-t border-cream/5">
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="col-span-2">
            <Link
              href="/"
              className="text-4xl font-display font-black tracking-tighter text-cream hover:text-gold transition-colors inline-block mb-6"
            >
              JARCY
            </Link>
            <p className="text-sm text-cream/50 max-w-xs leading-relaxed mb-8">
              High-performance beauty. Architectural aesthetics. Effortless Luxury.
            </p>
            {/* Email capture */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-0"
              aria-label="Email newsletter signup"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Your email"
                className="flex-1 bg-cream/10 border border-cream/10 text-cream placeholder:text-cream/30 px-4 py-3 text-xs focus:outline-none focus:border-gold transition-colors min-w-0"
              />
              <button
                type="submit"
                className="bg-gold text-ink px-5 py-3 text-xs uppercase tracking-widest font-bold hover:bg-gold-light transition-colors cursor-pointer border-none shrink-0"
              >
                Join
              </button>
            </form>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-cream/30 mb-5">
              Shop
            </h3>
            <ul className="space-y-3">
              {SHOP_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-cream/50 hover:text-gold transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-cream/30 mb-5">
              Support
            </h3>
            <ul className="space-y-3">
              {SUPPORT_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-cream/50 hover:text-gold transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand */}
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-cream/30 mb-5">
              Brand
            </h3>
            <ul className="space-y-3">
              {BRAND_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-cream/50 hover:text-gold transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <span className="text-[10px] uppercase tracking-widest text-cream/30">
            &copy; 2026 JARCY Lip Oil Collection. All rights reserved.
          </span>
          <div className="flex gap-6">
            {[
              { href: "#", label: "Instagram" },
              { href: "#", label: "TikTok" },
            ].map(({ href, label }) => (
              <a
                key={label}
                href={href}
                className="text-[10px] uppercase tracking-widest text-cream/30 hover:text-gold transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
