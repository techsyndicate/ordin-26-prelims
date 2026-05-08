"use client";
import Image from "next/image";
import CreateEventForm from "@/app/components/TEST_Create_Event";
import BuyTickets from "@/app/components/TEST_BuyTickets";
import MarqueeImageRender from "@/app/components/MarqueeImageRender";
import { TicketType } from "@/types/ticketType";
import { userType } from "@/types/userType";
import TicketSlider from "@/app/components/TicketSlider";
import Navbar from "./Navbar";
import { useRouter } from "next/navigation";

function HomePageClient({
  user,
  tickets,
}: {
  user: userType;
  tickets: TicketType[];
}) {
  const router = useRouter();
  return (
    <div>
      <div
        style={{
          position: "absolute",
          top: "17.5vh",
          right: "0px",
          background: "#A2252B",
          color: "white",
          width: "21vw",
          height: "9vw",
          display: "flex",
          alignItems: "center",
          justifyContent: "right",
          fontSize: "3.5vw",
          clipPath: "polygon(33% 0, 100% 0, 100% 100%, 33% 100%, 0 50%)",
          fontWeight: "bold",
          gap: "2vw",
          zIndex: "9999",
        }}
        onClick={() => {
          router.push("/news");
        }}
      >
        <div
          style={{
            width: "2vw",
            height: "2vw",
            background: "white",
            clipPath: "polygon(0 50%, 90% 0, 90% 100%)",
          }}
        ></div>
        <div style={{ marginRight: "2vw" }}>NEWS</div>
      </div>
      <div
        className="pb-[10vh]"
        style={{
          background: "linear-gradient(180deg, #080808 0%, #151515 100%)",
        }}
      >
        <Image
          src="/homepage/homepage-banner.png"
          width={600}
          height={600}
          style={{ width: "100vw" }}
          alt=""
        />
        <div style={{ width: "100vw", marginTop: "2vh" }}>
          {tickets.length > 0 && <MarqueeImageRender tickets={tickets} />}
        </div>
        {/* <div className="mt-[5vh]">
          <CreateEventForm userId={user?._id?.toString() || ""} />
          <BuyTickets userId={user?._id?.toString() || ""} />
          <p>Total tickets: {tickets.length}</p>
        </div> */}
        <TicketSlider user={user} tickets={tickets} />
        <Navbar active={"home"} />
      </div>
    </div>
  );
}

export default HomePageClient;
