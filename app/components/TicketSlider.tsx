import React from "react";
import { userType } from "@/types/userType";
import { TicketType } from "@/types/ticketType";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { useRouter } from "next/navigation";

function TicketSlider({
  user,
  tickets,
}: {
  user: userType;
  tickets: Array<TicketType>;
}) {
  const entryTicketImageByCodename: Record<string, string> = {
    "adult-entry-pass": "/homepage/homepage-adult-pass.png",
    "child-entry-pass": "/homepage/homepage-child-pass.png",
  };
  const router = useRouter();

  const entryTickets = user.entryTicket ?? [];
  const hasSlides = tickets.length > 0 || entryTickets.length > 0;

  return (
    <div className="">
      {!hasSlides ? (
        <Image
          src="/homepage/homepage-buy-tickets.png"
          width={1000}
          height={200}
          style={{ width: "100vw", height: "auto", marginTop: "3vh" }}
          alt={""}
          onClick={() => router.push("/buy-entry-pass")}
        />
      ) : (
        <div
          className="w-full pb-5 mt-[3vh]"
          style={
            {
              "--swiper-pagination-color": "rgba(255,255,255,0.65)",
              "--swiper-pagination-bullet-inactive-color":
                "rgba(255,255,255,1)",
              "--swiper-pagination-bullet-inactive-opacity": "0.3",
              "--swiper-pagination-bottom": "4vh",
            } as React.CSSProperties
          }
        >
          {" "}
          <Swiper
            modules={[Pagination]}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            spaceBetween={20}
            className="w-full"
          >
            {entryTickets.map((entryTicket) => (
              <SwiperSlide
                key={`entry-${entryTicket.ticket_id}`}
                className="flex justify-center items-center"
              >
                <div className="relative w-[95%] mx-auto h-full transform scale-[1.15]">
                  <h1
                    className="absolute z-10"
                    style={{
                      top: "13vh",
                      left: "20vw",
                      color: "#EFAF40",
                      fontSize: "3vw",
                      fontWeight: "700",
                      WebkitTextStrokeWidth: "0.1px",
                      WebkitTextStrokeColor: "#1B1C1B",
                    }}
                  >
                    {entryTicket.ticket_id}
                  </h1>
                  <Image
                    src={
                      entryTicketImageByCodename[entryTicket.codename] ??
                      "/homepage/homepage-buy-tickets.png"
                    }
                    width={1200}
                    height={400}
                    style={{ width: "100%", height: "auto", marginTop: "3vh" }}
                    alt={entryTicket.name}
                    priority
                  />
                </div>
              </SwiperSlide>
            ))}
            {tickets.map((ticket) => (
              <SwiperSlide
                key={ticket._id}
                className="flex justify-center items-center"
              >
                <div className="relative w-[95%] mx-auto h-full transform scale-[1.15]">
                  <h1
                    className="absolute z-10"
                    style={{
                      top: "13vh",
                      left: "20vw",
                      color: "#EFAF40",
                      fontSize: "3vw",
                      fontWeight: "700",
                      WebkitTextStrokeWidth: "0.1px",
                      WebkitTextStrokeColor: "#1B1C1B",
                    }}
                  >
                    {ticket.ticket_id}
                  </h1>
                  <Image
                    src={`/homepage/homepage-${ticket.codename}.png`}
                    width={1200}
                    height={400}
                    style={{ width: "100%", height: "auto", marginTop: "3vh" }}
                    alt="Event Ticket"
                    priority
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </div>
  );
}

export default TicketSlider;
