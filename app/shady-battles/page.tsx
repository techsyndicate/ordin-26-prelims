"use client";
import Image from "next/image";
import Navbar from "../components/Navbar";
import { useRouter } from "next/navigation";

function ShadyBattles() {
  const router = useRouter();
  return (
    <div>
      <Image
        src={"/shady-battles/upper-image.png"}
        alt={""}
        width={1000}
        height={1000}
        style={{ width: "100%" }}
      />
      <Image
        src={"/shady-battles/middle-image.png"}
        alt={""}
        width={1000}
        height={1000}
        style={{ width: "100%", marginTop: "-3vh" }}
        onClick={() => {
          router.push("/shady-battles/alt");
        }}
      />
      <div className="w-full flex items-center justify-center">
        <button
          className={`bg-[#D32931] px-[20vw] py-[2vh] rounded-[6vw]`}
          onClick={() => router.push("/sing")}
        >
          TEST YOUR SKILLS
        </button>
      </div>

      <Navbar active={"shady-battles"} />
    </div>
  );
}

export default ShadyBattles;
