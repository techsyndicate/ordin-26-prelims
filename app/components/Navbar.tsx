"use client";
import Image from "next/image";
import NavbarImageComponent from "./NavbarImageComponent";
import { Notyf } from "notyf";
import "notyf/notyf.min.css";

function Navbar({ active }: { active: string }) {
  const handleBagClick = () => {
    const notyf = new Notyf();
    notyf.error("Feature coming soon");
  };

  return (
    <div className="fixed bottom-[5vh] left-0 z-10 w-full flex justify-center">
      <div
        className="relative flex flex-row items-center justify-around w-[80vw] h-[8vh] overflow-hidden"
        style={{
          borderRadius: "5vw",
          border: "1px solid #747474",
          boxShadow:
            "0 100px 80px 0 rgba(0, 0, 0, 0.07), 0 41.778px 33.422px 0 rgba(0, 0, 0, 0.05), 0 22.336px 17.869px 0 rgba(0, 0, 0, 0.04), 0 12.522px 10.017px 0 rgba(0, 0, 0, 0.04), 0 6.65px 5.32px 0 rgba(0, 0, 0, 0.03), 0 2.767px 2.214px 0 rgba(0, 0, 0, 0.02)",
          backdropFilter: "blur(10px)",
        }}
      >
        <Image
          src={"/navbar/bg-new.png"}
          alt="navbar background"
          fill
          priority
          className="-z-10 object-cover w-[120vw] opacity-45"
        />
        <NavbarImageComponent
          active={active}
          name={"bag"}
          onClick={handleBagClick}
        />
        <NavbarImageComponent active={active} name={"shady-battles"} />
        <NavbarImageComponent active={active} name={"home"} />
        <NavbarImageComponent active={active} name={"map"} />
        <NavbarImageComponent active={active} name={"profile"} />
      </div>
    </div>
  );
}

export default Navbar;
