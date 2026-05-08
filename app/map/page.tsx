import Image from "next/image";
import MapPageBullet from "../components/MapPage/MapPageBullet";
import Navbar from "../components/Navbar";

function Map() {
  return (
    <div className="p-[8vw]">
      <Image
        src={"/map/map_text.png"}
        alt={""}
        width={1000}
        height={1000}
        style={{
          width: "40vw",
        }}
      />
      <Image
        src={"/map/map.png"}
        alt={""}
        width={1000}
        height={1000}
        style={{
          width: "100vw",
          marginTop: "5vh",
        }}
      />
      <div className="mt-[5vh] flex flex-col gap-[2vh] mb-[15vh]">
        <MapPageBullet
          number={"1"}
          text={"IRON EMPIRE"}
          subtext="IRON CASTLE | GODZILLA HYPER COASTER"
          color={"EFAF40"}
        />
        <MapPageBullet
          number={"2"}
          text={"NEON METROPOLIS"}
          subtext="STADIUM | NIGHT CLUBS | ARENAS"
          color={"A2252B"}
        />
        <MapPageBullet
          number={"3"}
          text={"THE FORBIDDEN WILDS"}
          subtext="MALEFICENT MOUNTAINS | DEATHLY FOREST"
          color={"EFAF40"}
        />
        <MapPageBullet
          number={"4"}
          text={"THE FORBIDDEN WILDS"}
          subtext="STAN’S BASEMENT | THE DEATH OF SLIM SHADY"
          color={"A2252B"}
        />
        <MapPageBullet
          number={"5"}
          text={"VILLAGE ENCORE"}
          subtext="MOM’S SPAGHETTI BISTRO | MOCKINGBIRD CAFE"
          color={"EFAF40"}
        />
        <MapPageBullet
          number={"6"}
          text={"HOTEL DISTRICT"}
          subtext="THE MARSHALL GRAND | DETROIT DREAMS RESORT"
          color={"A2252B"}
        />
      </div>
      <Navbar active={"map"} />
    </div>
  );
}

export default Map;
