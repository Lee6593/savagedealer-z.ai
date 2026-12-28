import Stripe from "stripe";
import { NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/products";
import { STORE } from "@/lib/config";

let stripeClient: Stripe | null = null;

function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || key === "sk_test_replace_me") {
    throw new Error(
      "Payments are not configured yet. Add STRIPE_SECRET_KEY in Vercel Project Settings → Environment Variables, then redeploy."
    );
  }
  if (!stripeClient) {
    stripeClient = new Stripe(key, { apiVersion: "2025-08-27.basil" });
  }
  return stripeClient;
}

interface CheckoutBody {
  items: { slug: string; quantity: number }[];
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as CheckoutBody;

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
    }

    // Resolve server-side from the catalogue so the client can't set prices.
    const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
    for (const item of body.items) {
      const product = PRODUCTS.find((p) => p.slug === item.slug);
      if (!product) {
        return NextResponse.json({ error: `Unknown product: ${item.slug}` }, { status: 400 });
      }
      const qty = Math.max(1, Math.min(Math.floor(item.quantity), product.stock));
      if (product.stock <= 0) {
        return NextResponse.json({ error: `${product.name} is out of stock.` }, { status: 409 });
      }
      line_items.push({
        price_data: {
          currency: "jpy",
          product_data: { name: `${product.setCode} — ${product.name}` },
          unit_amount: Math.round(product.priceJpy),
        },
        quantity: qty,
      });
    }

    // Shipping: server-side flat rate with free-shipping threshold, matching
    // what the cart page displays.
    const subtotal = body.items.reduce((s, i) => {
      const p = PRODUCTS.find((p) => p.slug === i.slug);
      return s + (p ? p.priceJpy * Math.min(i.quantity, p.stock) : 0);
    }, 0);

    if (subtotal > 0 && subtotal < STORE.freeShippingThresholdJpy) {
      line_items.push({
        price_data: {
          currency: "jpy",
          product_data: { name: "FedEx International Express (from Tokyo)" },
          unit_amount: STORE.shippingFlatJpy,
        },
        quantity: 1,
      });
    }

    // Prefer the configured site URL; fall back to request origin so
    // redirects work on Vercel even before env vars are set.
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;

    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${baseUrl}/cart?checkout=success`,
      cancel_url: `${baseUrl}/cart?checkout=cancelled`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Checkout failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
