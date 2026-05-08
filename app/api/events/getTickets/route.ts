import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import Ticket from "@/models/ticketModel";
import mongoose from "mongoose";

connect();

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { userId } = reqBody;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return NextResponse.json({ error: "Invalid userId" }, { status: 400 });
    }

    const user = await User.findById(userId).lean();

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const createTicketId = () => {
      const random = Math.floor(Math.random() * Math.pow(10, 14)).toString();
      const arr = random.split("");
      arr[4] = "-";
      arr[9] = "-";
      return "#" + arr.join("");
    };

    let ticketId = createTicketId();
    while (await Ticket.findOne({ ticket_id: ticketId })) {
      ticketId = createTicketId();
    }

    const newTicket = new Ticket({
      name: "Entry Pass",
      tagline: "guess who's back,",
      ticket_id: ticketId,
      codename: "ordin-26",
      uid: userId,
    });

    await newTicket.save();

    await User.findOneAndUpdate(
      { _id: userId },
      { $set: { entryTicket: newTicket } },
    );

    return NextResponse.json({
      message: "Ticket added successfully",
      success: true,
      ticket: newTicket,
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
