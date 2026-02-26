"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Send, CheckCircle } from "lucide-react";
import { useCart } from "@/lib/store";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useCart();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    showToast("Message sent successfully", "success");
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-t border-ink/10 pt-16 text-center"
      >
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-full bg-ink flex items-center justify-center">
            <CheckCircle className="text-gold" size={32} />
          </div>
        </div>
        <h2 className="text-3xl font-display uppercase tracking-tighter mb-4">
          Message Received
        </h2>
        <p className="text-ink/60 mb-12 max-w-sm mx-auto leading-relaxed">
          Our concierge team has received your inquiry. We aim to respond within 24 business hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-ink hover:text-gold transition-colors"
        >
          <ArrowLeft size={14} /> Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <div className="border-t border-ink/10 pt-12">
      <h2 className="text-xl font-display uppercase tracking-tighter mb-8">
        Send a Message
      </h2>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-[10px] uppercase tracking-widest font-bold text-ink/50 mb-2"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              autoComplete="name"
              required
              disabled={isSubmitting}
              placeholder="Your full name"
              className="w-full border border-ink/20 bg-transparent px-4 py-3 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-ink transition-colors disabled:opacity-50"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="block text-[10px] uppercase tracking-widest font-bold text-ink/50 mb-2"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              required
              disabled={isSubmitting}
              placeholder="your@email.com"
              className="w-full border border-ink/20 bg-transparent px-4 py-3 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-ink transition-colors disabled:opacity-50"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-[10px] uppercase tracking-widest font-bold text-ink/50 mb-2"
          >
            Subject
          </label>
          <div className="relative">
            <select
              id="contact-subject"
              name="subject"
              disabled={isSubmitting}
              className="w-full border border-ink/20 bg-cream px-4 py-3 text-sm text-ink focus:outline-none focus:border-ink transition-colors cursor-pointer appearance-none pr-10 disabled:opacity-50"
            >
              <option value="">Select a topic</option>
              <option value="order">Order Enquiry</option>
              <option value="product">Product Question</option>
              <option value="return">Return / Exchange</option>
              <option value="press">Press &amp; Partnerships</option>
              <option value="other">Other</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-ink/30">
              <ArrowLeft size={12} className="-rotate-90" />
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-[10px] uppercase tracking-widest font-bold text-ink/50 mb-2"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            disabled={isSubmitting}
            placeholder="How can we help you?"
            className="w-full border border-ink/20 bg-transparent px-4 py-3 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-ink transition-colors resize-none disabled:opacity-50"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="group w-full md:w-auto px-12 py-4 bg-ink text-cream text-xs uppercase tracking-widest font-bold hover:bg-gold hover:text-ink transition-all cursor-pointer border-none flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              Send Message
              <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
