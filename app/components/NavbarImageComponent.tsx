import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

function NavbarImageComponent({
  active,
  name,
  onClick,
}: {
  active: string;
  name: string;
  onClick?: () => void;
}) {
  const router = useRouter();
  return (
    <div
      className="relative h-full flex flex-col items-center justify-center cursor-pointer"
      onClick={() =>
        onClick ? onClick() : router.push(`/${name === "home" ? "" : name}`)
      }
    >
      {active === name ? (
        <div
          className={`h-full aspect-square bg-[#D32931] absolute rounded-[5vw] z-[-1] ${name === "profile" ? `ml-[3vw]` : name === "bag" ? `mr-[3vw]` : `mx-[3vw]`}`}
        />
      ) : (
        <div></div>
      )}
      <Image
        src={
          name === "home" || "bag"
            ? `/navbar/${name}.svg`
            : `/navbar/${name}.png`
        }
        alt={""}
        width={1000}
        height={100}
        style={{
          width: "7vw",
          aspectRatio: "square",
        }}
        className={
          active !== name
            ? `opacity-50`
            : name == "profile"
              ? `ml-[3vw]`
              : name == "bag"
                ? `mr-[3vw]`
                : `mx-[3vw]`
        }
      />
    </div>
  );
}

export default NavbarImageComponent;
