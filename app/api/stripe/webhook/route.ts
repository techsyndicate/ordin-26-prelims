import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import Ticket from "@/models/ticketModel";

export const runtime = "nodejs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2026-04-22.dahlia",
});

const createTicketId = () => {
  const random = Math.floor(Math.random() * Math.pow(10, 14)).toString();
  const arr = random.split("");
  arr[4] = "-";
  arr[9] = "-";
  return "#" + arr.join("");
};

const buildPurchases = (metadata: Stripe.MetadataParam) => {
  const purchases: { name: string; tagline: string; codename: string }[] = [];
  const adultCount = Number(metadata.adultEntryTicket || 0);
  const childCount = Number(metadata.childEntryTicket || 0);
  const additionalPass = String(metadata.additionalPass || "");
  const eightMile = String(metadata.eightMile || "false") === "true";

  for (let i = 0; i < adultCount; i += 1) {
    purchases.push({
      name: "Entry Ticket",
      tagline: "1 Adult (13 and above)",
      codename: "entry-adult",
    });
  }

  for (let i = 0; i < childCount; i += 1) {
    purchases.push({
      name: "Entry Ticket",
      tagline: "1 Child (below 13)",
      codename: "entry-child",
    });
  }

  if (additionalPass) {
    purchases.push({
      name: additionalPass,
      tagline: "Additional pass",
      codename: "additional-pass",
    });
  }

  if (eightMile) {
    purchases.push({
      name: "8 Mile Lightning Lane",
      tagline: "Add-on",
      codename: "eight-mile",
    });
  }

  return purchases;
};

export async function POST(request: NextRequest) {
  const signature = request.headers.get("stripe-signature");

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json(
      { error: "Missing webhook signature" },
      { status: 400 },
    );
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Stripe secret key not configured" },
      { status: 500 },
    );
  }

  const body = await request.text();

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const metadata = session.metadata || {};
    const userId = String(metadata.userId || "");

    if (userId) {
      await connect();

      const purchases = buildPurchases(metadata);
      const tickets = [] as (typeof Ticket)[];

      for (const purchase of purchases) {
        let ticketId = createTicketId();
        while (await Ticket.findOne({ ticket_id: ticketId })) {
          ticketId = createTicketId();
        }

        const newTicket = new Ticket({
          name: purchase.name,
          tagline: purchase.tagline,
          ticket_id: ticketId,
          codename: purchase.codename,
          uid: userId,
        });

        await newTicket.save();
        tickets.push(newTicket);
      }

      if (tickets.length > 0) {
        await User.findByIdAndUpdate(userId, {
          $push: { tickets: { $each: tickets } },
        });
      }
    }
  }

  return NextResponse.json({ received: true });
}
