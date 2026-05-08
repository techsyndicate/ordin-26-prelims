import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import Ticket from "@/models/ticketModel";

connect();

const createTicketId = () => {
  const random = Math.floor(Math.random() * Math.pow(10, 14)).toString();
  const arr = random.split("");
  // console.log();
  arr[4] = "-";
  arr[9] = "-";

  return "#" + arr.join("");
};

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { name, tagline, codename, userId } = reqBody;
    let ticketId = createTicketId();

    const existingTicket = await Ticket.findOne({ ticket_id: ticketId });
    if (existingTicket) {
      ticketId = createTicketId();
    }

    const newTicket = new Ticket({
      name: name,
      tagline: tagline,
      ticket_id: ticketId,
      codename: codename,
      uid: userId,
    });

    // console.log(ticketId);
    await newTicket.save();

    if (userId) {
      await User.findByIdAndUpdate(userId, { $push: { tickets: newTicket } });
    }

    return NextResponse.json({
      message: "Ticket created successfully",
      success: true,
      ticket: newTicket,
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
