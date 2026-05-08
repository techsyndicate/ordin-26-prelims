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
    const {
      userId,
      adultEntryTicket = 0,
      childEntryTicket = 0,
      additionalPass = "",
      eightMile = false,
    } = reqBody;

    const entryTickets: Array<{
      name: string;
      tagline: string;
      ticket_id: string;
      codename: string;
      uid: string;
    }> = [];

    for (let i = 0; i < adultEntryTicket; i += 1) {
      entryTickets.push({
        name: "Adult Entry Pass",
        tagline: "guess who's back,",
        ticket_id: createTicketId(),
        codename: "adult-entry-pass",
        uid: userId,
      });
    }

    for (let i = 0; i < childEntryTicket; i += 1) {
      entryTickets.push({
        name: "Child Entry Pass",
        tagline: "guess who's back,",
        ticket_id: createTicketId(),
        codename: "child-entry-pass",
        uid: userId,
      });
    }

    const extraTickets: Array<{
      name: string;
      tagline: string;
      ticket_id: string;
      codename: string;
      uid: string;
    }> = [];

    if (additionalPass) {
      let name = "";
      let tagline = "";
      let codename = "";

      if (additionalPass === "RAP GOD RIDE PASS") {
        name = "RAP GOD RIDE PASS";
        tagline = "shady's favorite,";
        codename = "rap-god-ride-pass";
      }

      if (additionalPass === "STAN VIP") {
        name = "STAN VIP";
        tagline = "dr. dre's approved,";
        codename = "stan-vip";
      }

      if (additionalPass === "THE LAST ACT") {
        name = "THE LAST ACT";
        tagline = "messing around in,";
        codename = "the-last-act";
      }

      if (name) {
        extraTickets.push({
          name,
          tagline,
          ticket_id: createTicketId(),
          codename,
          uid: userId,
        });
      }
    }

    if (eightMile) {
      extraTickets.push({
        name: "8 Mile Lightning Lane",
        tagline: "add-on",
        ticket_id: createTicketId(),
        codename: "eight-mile",
        uid: userId,
      });
    }

    if (userId) {
      await Ticket.insertMany([...entryTickets, ...extraTickets]);
      await User.findByIdAndUpdate(userId, {
        $push: {
          entryTicket: { $each: entryTickets },
          tickets: { $each: extraTickets },
        },
      });
    }

    return NextResponse.json({
      message: "Ticket created successfully, and added to user successfully",
      success: true,
      tickets: [...extraTickets],
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
