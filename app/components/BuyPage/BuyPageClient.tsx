"use client";

import Image from "next/image";
import PassTypes from "./PassTypes";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import AdditionalPassChild from "./AdditionalPassChild";
import { userType } from "@/types/userType";
import Navbar from "../Navbar";

function BuyPageClient({ user }: { user: userType | null }) {
  const [adultEntryTicket, setAdultEntryTicket] = useState(0);
  const [childEntryTicket, setChildEntryTicket] = useState(0);

  const [additionalPass, setAdditionalPass] = useState("");
  const [eightMile, setEightMile] = useState(false);
  const searchParams = useSearchParams();
  const fulfilledSessionRef = useRef<string | null>(null);
  const status = searchParams.get("status");
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    if (status !== "success" || !sessionId) {
      return;
    }

    if (fulfilledSessionRef.current === sessionId) {
      return;
    }

    fulfilledSessionRef.current = sessionId;

    const fulfillPurchase = async () => {
      try {
        const sessionRes = await fetch(
          `/api/stripe/session?session_id=${sessionId}`,
        );
        const sessionData = await sessionRes.json();

        if (sessionData.paymentStatus !== "paid") {
          return;
        }

        const metadata = sessionData.metadata || {};

        await fetch("/api/events/buy", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: metadata.userId,
            adultEntryTicket: Number(metadata.adultEntryTicket || 0),
            childEntryTicket: Number(metadata.childEntryTicket || 0),
            additionalPass: metadata.additionalPass || "",
            eightMile: metadata.eightMile === "true",
          }),
        });

        window.location.href = "/";
      } catch (error) {
        console.error("Error fulfilling purchase:", error);
      }
    };

    void fulfillPurchase();
  }, [status, sessionId]);

  const handleProceed = async () => {
    try {
      if (!user?._id) {
        return;
      }

      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user._id,
          adultEntryTicket,
          childEntryTicket,
          additionalPass,
          eightMile,
        }),
      });

      const data = await response.json();

      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Error processing purchase:", error);
    }
  };

  return (
    <div>
      <Image
        src="/back-btn.png"
        width={600}
        height={600}
        alt=""
        style={{ width: "4vw", height: "6vw", zIndex: 10 }}
        onClick={() => {
          window.history.back();
        }}
      />
      <h1 className="text-[7vw] font-medium mt-[3vh]">BUY PASSES</h1>
      <Image
        src="/buy-page/transaction-progress.png"
        width={1000}
        height={200}
        style={{ width: "100vw", height: "auto", marginTop: "3vh" }}
        alt={""}
      />
      <h2 className="text-[6vw] font-medium mt-[5vh]">
        Select your Entry Pass
      </h2>
      <PassTypes
        adultEntryTicket={adultEntryTicket}
        setAdultEntryTicket={setAdultEntryTicket}
        childEntryTicket={childEntryTicket}
        setChildEntryTicket={setChildEntryTicket}
      />
      <h2 className="text-[6vw] font-medium mt-[5vh]">
        Select an Additional Pass
      </h2>

      <div className="mt-[3vh] flex flex-col items-center justify-center gap-[2vh]">
        <AdditionalPassChild
          name="RAP GOD RIDE PASS"
          description="ACCESS TO ALL RIDES"
          price={"$30.00"}
          active={additionalPass === "RAP GOD RIDE PASS"}
          setActive={setAdditionalPass}
        />
        <AdditionalPassChild
          name="STAN VIP"
          description="ACCESS TO ALL RIDES AND EXPERIENCES"
          price={"$60.00"}
          active={additionalPass === "STAN VIP"}
          setActive={setAdditionalPass}
        />
        <AdditionalPassChild
          name="THE LAST ACT"
          description="ACCESS TO ALL EXPERIENCES"
          price={"$30.00"}
          active={additionalPass === "THE LAST ACT"}
          setActive={setAdditionalPass}
        />
      </div>
      <div
        className="flex flex-row mt-[2vh] gap-[2vw] items-center"
        onClick={() => setEightMile(!eightMile)}
      >
        <Image
          alt=""
          src={eightMile ? "/tick-square.png" : "/untick-square.png"}
          width={1000}
          height={1000}
          style={{ width: "7vw", height: "auto" }}
        />
        <p className="text-[4vw] italic">+ Add 8 Mile Lightning Lane</p>
      </div>

      <div className="w-full mt-[3vh] flex items-center justify-center mb-[15vh]">
        <button
          className={`${adultEntryTicket != 0 ? "bg-[#A2252B]" : "bg-gray-500"} px-[20vw] py-[2vh] rounded-[6vw]`}
          disabled={adultEntryTicket == 0}
          onClick={handleProceed}
        >
          PROCEED
        </button>
      </div>
      <Navbar active={"home"} />
    </div>
  );
}

export default BuyPageClient;
