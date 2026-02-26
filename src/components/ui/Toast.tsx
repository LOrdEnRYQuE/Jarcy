"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle, Info, X } from "lucide-react";
import { useCart } from "@/lib/store";

export default function Toast() {
  const { toast, hideToast } = useCart();

  const icons = {
    success: <CheckCircle size={16} className="text-gold" />,
    error: <AlertCircle size={16} className="text-rose" />,
    info: <Info size={16} className="text-silver" />,
  };

  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 20, x: "-50%" }}
          className="fixed bottom-12 left-1/2 z-200 flex items-center gap-4 bg-ink text-cream px-6 py-4 shadow-2xl min-w-[320px] pointer-events-auto"
        >
          {icons[toast.type]}
          <p className="text-xs font-bold uppercase tracking-widest flex-1">
            {toast.message}
          </p>
          <button
            onClick={hideToast}
            className="text-cream/30 hover:text-cream transition-colors cursor-pointer bg-transparent border-none p-1"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
