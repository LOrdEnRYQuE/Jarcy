import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Shipping & Delivery | JARCY",
  description: "Worldwide shipping and delivery tracking for Jarcy Lip Oil orders.",
};

export default function ShippingPage() {
  return (
    <main className="min-h-screen bg-cream text-ink pt-32 px-8">
      <div className="container mx-auto max-w-2xl">
        <Link href="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-ink/40 hover:text-ink transition-colors mb-12">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <h1 className="text-4xl md:text-6xl font-display uppercase tracking-tighter mb-12">Shipping & Delivery</h1>
        
        <div className="space-y-12">
          <section>
             <h2 className="text-xl font-bold uppercase tracking-wide mb-4">Processing Timelines</h2>
              <p className="text-ink/60 leading-relaxed mb-4">
                All Jarcy collection orders are processed beautifully and packed securely within 1-2 business days. Our warehouse operates Monday – Friday, excluding public holidays.
              </p>
              <p className="text-ink/60 leading-relaxed">
                You will receive a shipment notification email with a tracking number as soon as your package ships.
              </p>
          </section>

          <section>
             <h2 className="text-xl font-bold uppercase tracking-wide mb-4">Domestic Transit (US)</h2>
              <ul className="text-ink/60 leading-relaxed space-y-4">
                <li className="flex justify-between items-center border-b border-ink/5 pb-2">
                  <span>Standard Shipping (3-5 business days)</span>
                  <span className="font-bold text-ink">$5 | Free on $50+</span>
                </li>
                <li className="flex justify-between items-center border-b border-ink/5 pb-2">
                  <span>Expedited Shipping (2 business days)</span>
                  <span className="font-bold text-ink">$15</span>
                </li>
                <li className="flex justify-between items-center">
                  <span>Overnight Shipping (1 business day)</span>
                  <span className="font-bold text-ink">$25</span>
                </li>
              </ul>
          </section>

          <section>
             <h2 className="text-xl font-bold uppercase tracking-wide mb-4">International Transit</h2>
              <p className="text-ink/60 leading-relaxed">
                Jarcy extends its effortless luxury across the globe. Standard International Delivery requires 7-14 business days. Real-time rates and applicable customs duties are calculated at checkout via DHL Express so there are no surprises on arrival.
              </p>
          </section>

          <section>
             <h2 className="text-xl font-bold uppercase tracking-wide mb-4">Responsibility</h2>
              <p className="text-ink/60 leading-relaxed">
                For missing, lost, or stolen packages marked as delivered by the carrier, please reach out to our concierge immediately via <span className="text-gold font-bold">support@jarcylipoil.com</span>.
              </p>
          </section>
        </div>
      </div>
    </main>
  );
}
