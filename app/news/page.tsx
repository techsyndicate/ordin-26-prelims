"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

function NewsPage() {
  const router = useRouter();
  return (
    <div>
      <div
        style={{
          position: "fixed",
          width: "100vw",
          height: "100vh",
          backgroundImage: "url('/news/news-bg.png')",
          backgroundSize: "cover",
          zIndex: "5",
          top: "0",
          left: "0",
          padding: "6vw",
          display: "flex",
          flexDirection: "column",
          overflowY: "auto",
        }}
      >
        <Image
          src="/back-btn.png"
          width={600}
          height={600}
          alt=""
          style={{
            width: "4vw",
            height: "6vw",
            margin: "2vw 0 0 2vw",
            zIndex: "9999",
            position: "relative",
          }}
          onClick={() => {
            router.push("/");
          }}
        />
        <h1
          style={{
            marginTop: "8vw",
            fontSize: "7vw",
            fontWeight: "bold",
            fontStyle: "italic",
            marginLeft: "2vw",
          }}
        >
          HAPPENINGS
        </h1>

        <div
          style={{
            width: "100vw",
            height: "20vh",
            background: "linear-gradient(rgba(162, 37, 43, 0.2), #A2252B)",
            position: "fixed",
            bottom: 0,
            left: 0,
            pointerEvents: "none",
          }}
        ></div>

        <Image
          src="/news/news-headlines.png"
          width={600}
          height={600}
          alt=""
          style={{ width: "100vw", marginTop: "5.5vw" }}
        />

        <h1
          style={{
            margin: "0",
            marginTop: "10vw",
            fontSize: "7vw",
            fontWeight: "bold",
            fontStyle: "italic",
            marginLeft: "2vw",
          }}
        >
          EVENTS
        </h1>

        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "4vw",
          }}
        >
          <Image
            src="/news/news-sample-1.png"
            width={600}
            height={600}
            alt=""
            style={{ width: "35vw" }}
          />
          <div style={{ width: "50vw" }}>
            <h1 style={{ fontWeight: "bold", fontSize: "4vw" }}>
              POP-UP MEET &apos;N GREET
            </h1>
            <p style={{ color: "#ccc", fontSize: "2vw" }}>
              Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum
              dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit
              amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem
              ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor
              sit amet Lorem ipsum dolor sit amet.
            </p>
          </div>
        </div>

        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "4vw",
            marginBottom: "6vh",
          }}
        >
          <div style={{ width: "50vw" }}>
            <h1
              style={{ fontWeight: "bold", fontSize: "4vw", lineHeight: "1.2" }}
            >
              ANNUAL SUMMER-FEST INAUGERATED
            </h1>
            <p style={{ color: "#ccc", fontSize: "2vw" }}>
              Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum
              dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit
              amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet
            </p>
          </div>
          <Image
            src="/news/news-sample-2.png"
            width={600}
            height={600}
            alt=""
            style={{ width: "35vw" }}
          />
        </div>
      </div>
    </div>
  );
}

export default NewsPage;
