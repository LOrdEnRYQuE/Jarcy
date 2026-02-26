"use client";

import { motion } from "framer-motion";
import { Star, Gift, Zap, ShieldCheck, Package } from "lucide-react";

const BENEFITS = [
  { 
    title: "Silver Status", 
    points: "500+", 
    icon: <Zap size={18} className="text-silver" />,
    perks: ["10% Welcome Discount", "Early Access to Drops", "Birthday Gift"]
  },
  { 
    title: "Gold Status", 
    points: "2,500+", 
    icon: <Star size={18} className="text-gold" />,
    perks: ["15% Recurring Discount", "Free Express Shipping", "Private Concierge Access"]
  },
  { 
    title: "Executive Circle", 
    points: "10,000+", 
    icon: <ShieldCheck size={18} className="text-ink" />,
    perks: ["Personalized Shades", "Exclusive Event Invites", "Unlimited Replacements"]
  }
];

export default function RewardsPage() {
  const currentPoints = 680;
  const nextTierPoints = 2500;
  const progress = (currentPoints / nextTierPoints) * 100;

  return (
    <div className="space-y-16">
      <header>
        <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/40 mb-2">
          Loyalty
        </p>
        <h2 className="text-4xl md:text-5xl font-display tracking-tighter text-ink">
          Rewards & Status
        </h2>
      </header>

      {/* Hero Points Card */}
      <section className="bg-ink text-cream p-12 md:p-16 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold">Available Balance</p>
            <p className="text-7xl font-display tracking-tighter">{currentPoints}</p>
            <p className="text-xs uppercase tracking-widest font-bold text-cream/40">Loyalty Points</p>
          </div>
          
          <div className="flex-1 w-full max-w-md space-y-6">
            <div className="flex justify-between items-end">
              <p className="text-[10px] uppercase tracking-widest font-bold text-cream/60">
                Tier Progress: <span className="text-cream">Silver to Gold</span>
              </p>
              <p className="text-[10px] font-bold text-cream/40">
                {nextTierPoints - currentPoints} pts remaining
              </p>
            </div>
            <div className="h-0.5 w-full bg-cream/10 relative overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute left-0 top-0 h-full bg-gold"
              />
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <Star className="absolute top-[-20%] right-[-5%] text-cream/3 w-[40%] h-auto rotate-12" />
      </section>

      {/* Tiers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {BENEFITS.map((tier) => (
          <div key={tier.title} className="border border-ink/10 p-8 flex flex-col group hover:border-gold transition-colors">
            <div className="flex justify-between items-start mb-10">
              <div className="p-3 bg-ink/5 group-hover:bg-gold/10 transition-colors">
                {tier.icon}
              </div>
              <p className="text-[10px] font-bold tracking-widest text-ink/30 uppercase">{tier.points}</p>
            </div>
            <h3 className="text-xl font-display uppercase tracking-tighter text-ink mb-6">
              {tier.title}
            </h3>
            <ul className="space-y-4 flex-1">
              {tier.perks.map((perk, i) => (
                <li key={i} className="text-xs text-ink/60 flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full bg-gold/50" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* How to Earn */}
      <section className="border-t border-ink/10 pt-16">
        <h3 className="text-xs font-bold uppercase tracking-widest text-ink/40 mb-10">Way to Earn</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: "Purchase", note: "10 pts per $1 spent", icon: <Package size={16} /> },
            { label: "Referral", note: "500 pts per friend", icon: <Gift size={16} /> },
            { label: "Sign Up", note: "100 pts on join", icon: <Zap size={16} /> },
            { label: "Review", note: "50 pts per review", icon: <Star size={16} /> },
          ].map((item) => (
            <div key={item.label} className="space-y-3">
              <div className="text-ink/60">{item.icon}</div>
              <p className="text-sm font-bold uppercase tracking-tighter text-ink">{item.label}</p>
              <p className="text-[10px] uppercase font-bold tracking-widest text-ink/40">{item.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
