"use client";
import Image from "next/image";
import Navbar from "../../components/Navbar";

function AltEvent() {
  return (
    <div>
      <Image
        src={"/shady-battles/alt-event.png"}
        alt={""}
        width={1000}
        height={1000}
        style={{
          width: "100%",
        }}
      />
      <Image
        src="/back-btn.png"
        width={600}
        height={600}
        alt=""
        style={{
          width: "4vw",
          height: "6vw",
          position: "absolute",
          top: "4vh",
          left: "4vh",
          cursor: "pointer",
          zIndex: 10,
        }}
        onClick={() => {
          window.history.back();
        }}
      />
      <Navbar active={"shady-battles"} />
    </div>
  );
}

export default AltEvent;
