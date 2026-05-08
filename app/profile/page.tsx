import Image from "next/image";
import React from "react";
import ProfileCard from "../components/ProfilePage/ProfileCard";
import Navbar from "../components/Navbar";

function Profile() {
  return (
    <div>
      <Image
        src={"/profile/bg.png"}
        alt={""}
        width={1000}
        height={1000}
        className="w-screen"
      />
      <div className="flex flex-col items-center justify-center gap-[2vh] mt-[-2vh] mb-[15vh]">
        <ProfileCard
          title="View Tickets & Passes"
          special={true}
          icon="/profile/ticket.svg"
        />
        <ProfileCard title="Payment Methods" icon="/profile/card.svg" />
        <ProfileCard title="Park Hours & Info" icon="/profile/tree.svg" />
        <ProfileCard title="Help" icon="/profile/information.svg" />
      </div>
      <Navbar active={"profile"} />
    </div>
  );
}

export default Profile;
