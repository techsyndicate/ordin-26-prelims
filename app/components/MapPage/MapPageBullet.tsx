import Image from "next/image";
import React from "react";

function MapPageBullet({
  number,
  text,
  subtext,
  color,
}: {
  number: string;
  text: string;
  subtext?: string;
  color: string;
}) {
  return (
    <div className="flex flex-row items-center">
      <Image
        src={`/map/${number}.png`}
        alt={""}
        width={1000}
        height={1000}
        className="w-[8vw]"
      />
      <div className="ml-[3vw]">
        <p className={`text-[6vw] font-medium text-[#${color}]`}>{text}</p>
        {subtext && (
          <p className="text-[2.5vw] italic text-[rgba(255,255,255,0.6)]">
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
}

export default MapPageBullet;
