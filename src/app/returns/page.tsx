import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Returns & Exchanges | JARCY",
  description: "Jarcy Lip Oil return policy and instructions for effortless returns.",
};

export default function ReturnsPage() {
  return (
    <main className="min-h-screen bg-cream text-ink pt-32 px-8">
      <div className="container mx-auto max-w-2xl">
        <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-ink/40 hover:text-ink transition-colors mb-12">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <h1 className="text-4xl md:text-6xl font-display uppercase tracking-tighter mb-12">Returns & Exchanges</h1>
        
        <div className="space-y-12">
          <section>
             <h2 className="text-xl font-bold uppercase tracking-wide mb-4">Our Promise</h2>
              <p className="text-ink/60 leading-relaxed mb-4">
                We stand behind the architecture of our lip oil collection. If you aren&apos;t completely satisfied with your purchase for any reason, we offer effortless 30-day returns.
              </p>
              <p className="text-ink/60 leading-relaxed">
                Returns must be initiated within 30 days of the delivery date. Gift card purchases and final sale items are non-refundable.
              </p>
          </section>

          <section>
             <h2 className="text-xl font-bold uppercase tracking-wide mb-4">How to Initate a Return</h2>
              <ol className="text-ink/60 leading-relaxed space-y-4">
                <li className="flex items-start gap-4">
                  <span className="text-gold font-bold">01</span>
                  <span>Email us with your order number at <span className="text-ink font-bold">returns@jarcylipoil.com</span>.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-gold font-bold">02</span>
                  <span>Our concierge team will provide a prepaid return label.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-gold font-bold">03</span>
                  <span>Ensure items are securely packed in their original boxes.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-gold font-bold">04</span>
                  <span>Drop the package at any local carrier access point.</span>
                </li>
              </ol>
              <p className="mt-8 text-ink/40 text-[10px] uppercase tracking-widest">Please allow 5-7 business days upon receipt for processing.</p>
          </section>

          <section>
             <h2 className="text-xl font-bold uppercase tracking-wide mb-4">Damaged Items upon Arrival</h2>
              <p className="text-ink/60 leading-relaxed">
                Quality control is paramount. If your items arrive compromised, please email us a photograph of the defect within 48 hours for an immediate replacement without needing to return the original item.
              </p>
          </section>
        </div>
      </div>
    </main>
  );
}
