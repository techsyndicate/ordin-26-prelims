import React from "react";

function AdditionalPassChild({
  name,
  description,
  price,
  active,
  setActive,
}: {
  name: string;
  description: string;
  price: string;
  active: boolean;
  setActive: (name: string) => void;
}) {
  return (
    <div>
      <div
        className="flex flex-col items-center justify-center"
        onClick={() => (active ? setActive("") : setActive(name))}
      >
        <div
          className={`flex flex-row justify-between px-[5vw] w-[80vw] h-[12vh] rounded-[10px] border ${active ? "border-[#5B0707]" : "border-[#3D3D3D]"}`}
        >
          <div className="left flex flex-row items-center justify-center">
            <div className="flex flex-col justify-center">
              <h1 className="text-[4vw]">{name}</h1>
              <h1 className="text-[2.3vw] text-[#B6B5B5]">{description}</h1>
            </div>
          </div>
          <div className="right flex flex-col items-center justify-center">
            <h1 className="text-[5.3vw]">{price}</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdditionalPassChild;
