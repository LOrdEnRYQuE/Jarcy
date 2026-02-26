"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { useCart } from "@/lib/store";

const QUICK_STATS = [
  { label: "Total Orders", value: "2" },
  { label: "Loyalty Points", value: "680" },
  { label: "Shades Owned", value: "3" },
];

export default function AccountDashboard() {
  const { addItem, showToast } = useCart();
  const favoriteShade = PRODUCTS[3]; // Mock Mocha as favorite

  const handleRestock = () => {
    addItem({
      id: favoriteShade.id,
      name: favoriteShade.name,
      price: favoriteShade.price,
      image: favoriteShade.image,
    });
    showToast(`${favoriteShade.name} added to cart`, "success");
  };

  return (
    <div className="space-y-12 pb-20">
      <header className="flex justify-between items-end">
        <div>
          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/40 mb-2">
            Welcome back
          </p>
          <h2 className="text-4xl md:text-6xl font-display tracking-tighter text-ink">
            Concierge
          </h2>
        </div>
        <Link href="/account/rewards" className="flex flex-col items-end group">
           <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-ink/20 mb-1">Status</p>
           <span className="text-[11px] uppercase tracking-widest font-black text-gold bg-gold/5 px-3 py-1 border border-gold/10 group-hover:bg-gold/10 transition-colors">Silver Member</span>
        </Link>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        {QUICK_STATS.map(({ label, value }) => (
          <div key={label} className="border border-ink/10 p-5 text-center">
            <p className="text-2xl font-display tracking-tighter text-ink mb-1">{value}</p>
            <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-ink/40">{label}</p>
          </div>
        ))}
      </div>

      {/* Signature Shade Hero */}
      <section className="bg-ink text-cream p-10 relative overflow-hidden group">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="w-28 h-36 relative shrink-0">
            <Image
              src={favoriteShade.image}
              alt={favoriteShade.name}
              fill
              sizes="112px"
              className="object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="space-y-3 text-center md:text-left">
            <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-gold">
              Your Signature Shade
            </p>
            <p className="text-3xl font-display tracking-tighter">{favoriteShade.name}</p>
            <p className="text-cream/60 text-sm max-w-sm leading-relaxed">
              {favoriteShade.short_description}
            </p>
            <div className="flex gap-3 justify-center md:justify-start pt-2">
              <button
                onClick={handleRestock}
                className="text-xs uppercase font-bold tracking-widest border border-cream/30 px-6 py-2.5 hover:bg-cream hover:text-ink transition-colors cursor-pointer bg-transparent text-cream"
              >
                Restock
              </button>
              <Link
                href={`/product/${favoriteShade.slug}`}
                className="text-xs uppercase font-bold tracking-widest text-cream/40 hover:text-gold transition-colors flex items-center gap-2"
              >
                View Shade <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>

        {/* Background swirl overlay */}
        <div className="absolute inset-0 z-0 opacity-8 pointer-events-none mix-blend-luminosity">
          <Image src={favoriteShade.swirl} alt="" fill className="object-cover" />
        </div>
      </section>

      {/* Activity Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Order */}
        <div className="border border-ink/10 p-8 flex flex-col justify-between hover:border-gold transition-colors group">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Package size={14} strokeWidth={1.5} className="text-ink/40" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-ink/60">Recent Order</h3>
            </div>
            <p className="text-[10px] uppercase tracking-widest text-ink/30 mb-5">
              #JARCY-4902 &mdash; Delivered
            </p>
            <div className="w-16 h-20 bg-ink/5 relative">
              <Image
                src={PRODUCTS[1].image}
                alt="Petal"
                fill
                sizes="64px"
                className="object-contain p-2"
              />
            </div>
          </div>
          <div className="mt-8 flex justify-between items-center text-xs uppercase font-bold tracking-widest">
            <Link
              href="/account/orders"
              className="text-gold hover:underline flex items-center gap-1.5 group-hover:gap-3 transition-all"
            >
              View Details <ArrowRight size={11} />
            </Link>
            <span className="text-ink">$34.00</span>
          </div>
        </div>

        {/* Rewards Progress */}
        <div className="border border-ink/10 p-8 flex flex-col justify-between bg-ink/2">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-ink/60 mb-4">
              Rewards Tier
            </h3>
            <p className="text-3xl font-display tracking-tighter mb-4 text-ink">SILVER</p>
            <p className="text-ink/50 text-sm leading-relaxed">
              2,500 points until Gold Status. Enjoy 10% off your next purchase.
            </p>
          </div>
          <div className="mt-8 space-y-2">
            <div className="flex justify-between text-[9px] uppercase tracking-widest text-ink/40 font-bold">
              <span>680 pts</span>
              <span>3,180 pts</span>
            </div>
            <div className="w-full h-0.5 bg-ink/10 relative overflow-hidden">
              <div
                className="absolute left-0 top-0 h-full bg-gold transition-all duration-1000"
                style={{ width: "21%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
