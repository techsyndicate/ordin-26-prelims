import { TicketType } from "@/types/ticketType";
import React from "react";
import Marquee from "react-fast-marquee";
import Image from "next/image";
function MarqueeImageRender({ tickets }: { tickets: TicketType[] }) {
  let rides: string[] = [];

  for (let i = 0; i < tickets.length; i++) {
    if (tickets[i].codename === "rap-god-ride-pass") {
      rides = ["godzilla", "collapse", "basement"];
      break;
    }
    if (tickets[i].codename === "stan-vip") {
      rides = ["godzilla", "collapse", "basement", "shady", "show"];
      break;
    }
    if (tickets[i].codename === "the-last-act") {
      rides = ["shady", "show"];
      break;
    }
  }

  return (
    <div className="">
      <Marquee speed={80}>
        {rides.map((ride) => (
          <div className="" key={ride}>
            <Image
              src={`/homepage/homepage-${ride}.png`}
              width={1000}
              height={100}
              style={{
                height: "2.5vh",
                width: "auto",
              }}
              alt=""
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
}

export default MarqueeImageRender;
