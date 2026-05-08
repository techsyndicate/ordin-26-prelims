"use client";
import Image from "next/image";
import React from "react";
import { Notyf } from "notyf";
import "notyf/notyf.min.css";

function ProfileCard({
  title,
  special,
  icon,
}: {
  title: string;
  special?: boolean;
  icon: string;
}) {
  const handleClick = () => {
    const notyf = new Notyf();
    notyf.error("Feature coming soon");
  };

  return (
    <div onClick={handleClick} className="cursor-pointer">
      <div
        className={`flex px-[5vw] py-[2.3vh] items-center justify-between flex-row w-[80vw] ${special ? "bg-[#A2252B]" : "bg-[#1A1A1A]"} rounded-xl`}
      >
        <Image
          src={icon}
          alt={""}
          width={1000}
          height={1000}
          className="w-[8vw]"
        />{" "}
        <p className="text-[4.5vw]">{title}</p>
      </div>
    </div>
  );
}

export default ProfileCard;
