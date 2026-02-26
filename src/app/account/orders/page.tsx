"use client";

import Image from "next/image";
import { ArrowRight, Package, ExternalLink } from "lucide-react";
import { PRODUCTS } from "@/lib/data";

const ORDERS = [
  {
    id: "JARCY-4902",
    date: "Feb 12, 2026",
    status: "Delivered",
    total: 34.00,
    items: [
      { product: PRODUCTS[1], quantity: 1 }
    ]
  },
  {
    id: "JARCY-3811",
    date: "Jan 28, 2026",
    status: "Delivered",
    total: 68.00,
    items: [
      { product: PRODUCTS[3], quantity: 2 }
    ]
  }
];

export default function OrdersPage() {
  return (
    <div className="space-y-12">
      <header>
        <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-ink/40 mb-2">
          Purchases
        </p>
        <h2 className="text-4xl md:text-5xl font-display tracking-tighter text-ink">
          Order History
        </h2>
      </header>

      <div className="space-y-8">
        {ORDERS.map((order) => (
          <div 
            key={order.id} 
            className="border border-ink/10 p-8 hover:border-ink/20 transition-all group"
          >
            {/* Order Meta */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 pb-6 border-b border-ink/5">
              <div className="space-y-1">
                <p className="text-xs font-bold text-ink uppercase tracking-widest">
                  Order {order.id}
                </p>
                <p className="text-[10px] text-ink/40 uppercase tracking-widest">
                  Placed on {order.date}
                </p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest text-ink/40 font-bold mb-1">Status</p>
                  <span className="text-[11px] uppercase tracking-tighter font-black text-ink flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    {order.status}
                  </span>
                </div>
                <div className="h-8 w-px bg-ink/10" />
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest text-ink/40 font-bold mb-1">Total</p>
                  <p className="text-sm font-bold">${order.total.toFixed(2)}</p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="space-y-6">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-6">
                  <div className="w-16 h-20 bg-ink/5 relative shrink-0">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="64px"
                      className="object-contain p-2"
                    />
                  </div>
                  <div className="flex-1 flex justify-between items-center">
                    <div>
                      <h4 className="text-sm font-bold text-ink mb-1 uppercase tracking-tighter">
                        {item.product.name}
                      </h4>
                      <p className="text-[10px] text-ink/40 uppercase tracking-[0.2em] font-bold">
                        Qty: {item.quantity} &bull; ${item.product.price}
                      </p>
                    </div>
                    <button className="text-[9px] uppercase tracking-[0.3em] font-black text-gold hover:text-ink transition-colors cursor-pointer bg-transparent border-none">
                      Buy Again
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-10 pt-6 border-t border-ink/5 flex justify-end gap-6 text-[10px] font-bold uppercase tracking-widest text-ink/40">
              <button className="hover:text-ink transition-colors flex items-center gap-2 cursor-pointer bg-transparent border-none">
                Track Shipment <ExternalLink size={12} />
              </button>
              <button className="hover:text-ink transition-colors flex items-center gap-2 cursor-pointer bg-transparent border-none">
                Get Support <ArrowRight size={12} />
              </button>
            </div>
          </div>
        ))}

        {/* Empty State Mock */}
        {ORDERS.length === 0 && (
          <div className="border border-ink/10 p-20 text-center space-y-6">
            <Package size={32} strokeWidth={1} className="mx-auto text-ink/20" />
            <p className="text-ink/40 text-sm uppercase tracking-widest font-bold">No orders found</p>
            <button className="px-12 py-4 bg-ink text-cream text-[10px] uppercase tracking-widest font-bold hover:bg-gold hover:text-ink transition-all">
              Start Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
