import { NextResponse } from 'next/server';
import Stripe from 'stripe';

// Initialize Stripe with a test key fallback
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_123', {
  apiVersion: '2026-02-25.clover',
});

interface CheckoutItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export async function POST(req: Request) {
  try {
    const { items } = await req.json() as { items: CheckoutItem[] };
    
    // Validate items
    if (!items || items.length === 0) {
      return new NextResponse('Items not found.', { status: 400 });
    }

    // Format items for Stripe Checkout
    const lineItems = items.map((item: CheckoutItem) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
          images: [new URL(item.image, process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').toString()],
        },
        unit_amount: item.price * 100, // Amount in cents
      },
      quantity: item.quantity,
    }));

    // Create Checkout Session
    let sessionUrl = '';

    // MOCK MODE: If using sample keys, simulate a successful redirect
    if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes('sample')) {
      console.log('💎 [MOCK_CHECKOUT] Simulating checkout for:', items.map((i: CheckoutItem) => i.name).join(', '));
      sessionUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/checkout/success`;
    } else {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: lineItems,
        mode: 'payment',
        success_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/checkout/cancel`,
      });
      sessionUrl = session.url || '';
    }

    return NextResponse.json({ url: sessionUrl });
    
  } catch (error) {
    console.error('[CHECKOUT_ERROR]', error);
    const message = error instanceof Error ? error.message : 'Internal error';
    return new NextResponse(message, { status: 500 });
  }
}
