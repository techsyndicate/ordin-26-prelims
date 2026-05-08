import React from "react";
import Image from "next/image";

interface PassTypesProps {
  adultEntryTicket: number;
  setAdultEntryTicket: React.Dispatch<React.SetStateAction<number>>;
  childEntryTicket: number;
  setChildEntryTicket: React.Dispatch<React.SetStateAction<number>>;
}

function PassTypes({
  adultEntryTicket,
  setAdultEntryTicket,
  childEntryTicket,
  setChildEntryTicket,
}: PassTypesProps) {
  return (
    <div>
      <div className="flex flex-col items-center justify-center mt-[3vh]">
        <div
          className={`flex flex-row justify-between px-[5vw] w-[80vw] h-[12vh] rounded-[10px] border ${adultEntryTicket > 0 ? "border-[#5B0707]" : "border-[#3D3D3D]"}`}
        >
          <div className="left flex flex-row items-center justify-center">
            <div className="flex flex-col justify-center items-center ">
              <Image
                src={`/buy-page/up-arrow${adultEntryTicket > 0 ? "-active" : ""}.png`}
                alt={""}
                width={1000}
                height={600}
                style={{
                  width: "5vw",
                }}
                onClick={() => setAdultEntryTicket(adultEntryTicket + 1)}
              />
              <h1 className="text-[4.5vw]">{adultEntryTicket}</h1>
              <Image
                src={`/buy-page/down-arrow${adultEntryTicket > 0 ? "-active" : ""}.png`}
                alt={""}
                width={1000}
                height={600}
                style={{
                  width: "5vw",
                }}
                onClick={() =>
                  adultEntryTicket > 0
                    ? setAdultEntryTicket(adultEntryTicket - 1)
                    : setAdultEntryTicket(0)
                }
              />{" "}
            </div>

            <div className="flex flex-col justify-center ml-[5vw]">
              <h1 className="text-[4vw]">ENTRY TICKET</h1>
              <h1 className="text-[2.3vw] text-[#B6B5B5]">
                1 ADULT (13 AND ABOVE)
              </h1>
            </div>
          </div>
          <div className="right flex flex-col items-center justify-center">
            <h1 className="text-[5.3vw]">$75.00</h1>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center mt-[2vh]">
        <div
          className={`flex flex-row justify-between px-[5vw] w-[80vw] h-[12vh] rounded-[10px] border ${childEntryTicket > 0 ? "border-[#5B0707]" : "border-[#3D3D3D]"}`}
        >
          <div className="left flex flex-row items-center justify-center">
            <div className="flex flex-col justify-center items-center ">
              <Image
                src={`/buy-page/up-arrow${childEntryTicket > 0 ? "-active" : ""}.png`}
                alt={""}
                width={1000}
                height={600}
                style={{
                  width: "5vw",
                }}
                onClick={() => setChildEntryTicket(childEntryTicket + 1)}
              />
              <h1 className="text-[4.5vw]">{childEntryTicket}</h1>
              <Image
                src={`/buy-page/down-arrow${childEntryTicket > 0 ? "-active" : ""}.png`}
                alt={""}
                width={1000}
                height={600}
                style={{
                  width: "5vw",
                }}
                onClick={() =>
                  childEntryTicket > 0
                    ? setChildEntryTicket(childEntryTicket - 1)
                    : setChildEntryTicket(0)
                }
              />{" "}
            </div>

            <div className="flex flex-col justify-center ml-[5vw]">
              <h1 className="text-[4vw]">ENTRY TICKET</h1>
              <h1 className="text-[2.3vw] text-[#B6B5B5]">
                1 CHILD (BELOW 13)
              </h1>
            </div>
          </div>
          <div className="right flex flex-col items-center justify-center">
            <h1 className="text-[5.3vw]">$25.00</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PassTypes;
