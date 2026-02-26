"use client";

import { motion } from "framer-motion";

export default function AnnouncementBar() {
  return (
    <motion.div 
      initial={{ y: -40 }}
      animate={{ y: 0 }}
      className="bg-ink text-cream h-10 flex items-center justify-center px-8 relative z-10"
    >
      <div className="flex items-center gap-6 overflow-hidden whitespace-nowrap">
        <div className="flex items-center gap-6 animate-infinite-scroll">
          <p className="text-[9px] uppercase tracking-[0.4em] font-bold">
            Free Worldwide Shipping on Orders Over £50 / €60
          </p>
          <span className="text-gold">•</span>
          <p className="text-[9px] uppercase tracking-[0.4em] font-bold">
            Join the Inner Circle for 10% Off
          </p>
          <span className="text-gold">•</span>
          <p className="text-[9px] uppercase tracking-[0.4em] font-bold">
            Liquid Glass Collection Now Live
          </p>
          <span className="text-gold">•</span>
        </div>
        {/* Duplicate for seamless loop if needed, but for now simple marquee style or static is fine */}
      </div>
    </motion.div>
  );
}
