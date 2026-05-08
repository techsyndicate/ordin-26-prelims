import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

export const runtime = "nodejs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2026-04-22.dahlia",
});

const PRICE_MAP: Record<string, number> = {
  "RAP GOD RIDE PASS": 282780,
  "STAN VIP": 565560,
  "THE LAST ACT": 282780,
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userId,
      adultEntryTicket,
      childEntryTicket,
      additionalPass,
      eightMile,
    } = body;

    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        { error: "Stripe secret key not configured" },
        { status: 500 },
      );
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const lineItems: any[] = [];

    if (adultEntryTicket > 0) {
      lineItems.push({
        price_data: {
          currency: "inr",
          product_data: { name: "Entry Ticket - Adult" },
          unit_amount: 706950,
        },
        quantity: adultEntryTicket,
      });
    }

    if (childEntryTicket > 0) {
      lineItems.push({
        price_data: {
          currency: "inr",
          product_data: { name: "Entry Ticket - Child" },
          unit_amount: 235650,
        },
        quantity: childEntryTicket,
      });
    }

    if (additionalPass && PRICE_MAP[additionalPass]) {
      lineItems.push({
        price_data: {
          currency: "inr",
          product_data: { name: additionalPass },
          unit_amount: PRICE_MAP[additionalPass],
        },
        quantity: 1,
      });
    }

    if (eightMile) {
      lineItems.push({
        price_data: {
          currency: "inr",
          product_data: { name: "8 Mile Lightning Lane" },
          unit_amount: 188520,
        },
        quantity: 1,
      });
    }

    if (lineItems.length === 0) {
      return NextResponse.json({ error: "No items selected" }, { status: 400 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${baseUrl}/buy-entry-pass?status=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/buy-entry-pass?status=cancel`,
      metadata: {
        userId: userId || "",
        adultEntryTicket: String(adultEntryTicket || 0),
        childEntryTicket: String(childEntryTicket || 0),
        additionalPass: additionalPass || "",
        eightMile: eightMile ? "true" : "false",
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Stripe checkout error:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
