"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, MapPin, CreditCard, Shield, ChevronRight } from "lucide-react";
import { useCart } from "@/lib/store";

export default function SettingsPage() {
  const { showToast } = useCart();
  const [editingSection, setEditingSection] = useState<string | null>(null);

  const sections = [
    { 
      id: "profile", 
      title: "Personal Profile", 
      icon: <User size={16} />,
      content: { "Name": "Lead User", "Email": "leads@example.co", "Phone": "+1 (555) 123-4567" }
    },
    { 
      id: "address", 
      title: "Shipping Address", 
      icon: <MapPin size={16} />,
      content: { "Default": "123 Luxury Lane, Beverly Hills, CA 90210" }
    },
    { 
      id: "payment", 
      title: "Payment Methods", 
      icon: <CreditCard size={16} />,
      content: { "Visa ending in 4242": "Expires 04/28" }
    },
    { 
      id: "security", 
      title: "Password & Security", 
      icon: <Shield size={16} />,
      content: { "Last changed": "3 months ago" }
    }
  ];

  const handleSave = (section: string) => {
    setEditingSection(null);
    showToast(`${section} updated successfully`, "success");
  };

  return (
    <div className="space-y-16">
      <header>
        <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/40 mb-2">
          Concierge
        </p>
        <h2 className="text-4xl md:text-5xl font-display tracking-tighter text-ink">
          Account Settings
        </h2>
      </header>

      <div className="divide-y divide-ink/10">
        {sections.map((section) => (
          <div key={section.id} className="py-12 first:pt-0">
            <div className="flex flex-col md:flex-row justify-between items-start gap-10">
              {/* Info Column */}
              <div className="md:w-1/3 space-y-4">
                <div className="flex items-center gap-3 text-ink/40">
                  {section.icon}
                  <h3 className="text-xs font-bold uppercase tracking-widest">{section.title}</h3>
                </div>
              </div>

              {/* Data Column */}
              <div className="flex-1 w-full space-y-8">
                <AnimatePresence mode="wait">
                  {editingSection === section.id ? (
                    <motion.div
                      key="editing"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      {Object.entries(section.content).map(([label, value]) => (
                        <div key={label} className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest font-bold text-ink/50">
                            {label}
                          </label>
                          <input 
                            type="text" 
                            defaultValue={value} 
                            className="w-full border border-ink/20 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-ink transition-colors"
                          />
                        </div>
                      ))}
                      <div className="flex gap-4 pt-4">
                        <button 
                          onClick={() => handleSave(section.title)}
                          className="px-8 py-3 bg-ink text-cream text-[10px] uppercase tracking-widest font-bold hover:bg-gold hover:text-ink transition-all cursor-pointer border-none"
                        >
                          Save Changes
                        </button>
                        <button 
                          onClick={() => setEditingSection(null)}
                          className="px-8 py-3 border border-ink/10 text-ink text-[10px] uppercase tracking-widest font-bold hover:bg-ink/5 transition-all cursor-pointer bg-transparent"
                        >
                          Cancel
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="viewing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-6"
                    >
                      {Object.entries(section.content).map(([label, value]) => (
                        <div key={label} className="flex flex-col sm:flex-row justify-between sm:items-baseline border-b border-ink/5 pb-4">
                          <span className="text-[10px] uppercase tracking-widest font-bold text-ink/30 mb-1 sm:mb-0">
                            {label}
                          </span>
                          <span className="text-sm font-bold text-ink">
                            {value}
                          </span>
                        </div>
                      ))}
                      <button 
                        onClick={() => setEditingSection(section.id)}
                        className="text-[10px] uppercase tracking-widest font-bold text-gold hover:text-ink transition-colors flex items-center gap-2 cursor-pointer bg-transparent border-none mt-2"
                      >
                        Edit Details <ChevronRight size={12} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Advanced Security Area */}
      <section className="bg-rose/5 p-12 border border-rose/10 mt-12">
        <h3 className="text-xs font-bold uppercase tracking-widest text-ink/60 mb-6 flex items-center gap-2">
          <Shield size={14} className="text-rose/40" /> Account Security
        </h3>
        <p className="text-sm text-ink/50 mb-8 leading-relaxed max-w-lg">
          Deleting your JARCY account will permanently remove all order history, saved addresses, and loyalty points. This action cannot be undone.
        </p>
        <button className="text-[10px] uppercase tracking-widest font-bold text-rose hover:text-ink transition-colors bg-transparent border-none cursor-not-allowed opacity-50 underline underline-offset-4">
          Request Account Deletion
        </button>
      </section>
    </div>
  );
}
