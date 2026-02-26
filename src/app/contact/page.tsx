import { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the JARCY team. Questions about orders, products, or press inquiries — we&apos;re here.",
};

const CONTACT_OPTIONS = [
  {
    label: "Customer Care",
    detail: "hello@jarcy.co",
    note: "Orders, returns & product questions",
    href: "mailto:hello@jarcy.co",
  },
  {
    label: "Press & Partnerships",
    detail: "press@jarcy.co",
    note: "Editorial, gifting & collaborations",
    href: "mailto:press@jarcy.co",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-cream text-ink pt-36 pb-24 px-8 md:px-24">
      <div className="max-w-2xl mx-auto">
        <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/40 mb-4">
          Get In Touch
        </p>
        <h1 className="text-5xl md:text-7xl font-display uppercase tracking-tighter leading-none mb-12">
          Contact
        </h1>

        {/* Contact Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {CONTACT_OPTIONS.map(({ label, detail, note, href }) => (
            <a
              key={label}
              href={href}
              className="border border-ink/10 p-8 hover:border-gold transition-colors group block"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-ink/40 mb-3">
                {label}
              </p>
              <p className="text-lg font-bold group-hover:text-gold transition-colors mb-2">
                {detail}
              </p>
              <p className="text-sm text-ink/50">{note}</p>
            </a>
          ))}
        </div>

        {/* Interactive form (client component) */}
        <ContactForm />

        <p className="mt-8 text-xs text-ink/40 leading-relaxed">
          We aim to respond to all enquiries within 24&ndash;48 business hours.
          For urgent order issues, please include your order number.
        </p>
      </div>
    </main>
  );
}
