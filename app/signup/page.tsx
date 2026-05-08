"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";
import { Notyf } from "notyf";
import "notyf/notyf.min.css";

export default function SignupPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
    username: "",
  });

  const onSignup = async () => {
    try {
      const response = await axios.post("/api/users/signup", user);
      router.push("/login");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log("Signup failed", error.message);
      const notyf = new Notyf();
      notyf.error(
        error.response?.data?.error || error.message || "Signup failed",
      );
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 gap-[2vh]">
      <Image
        src={"/signup.png"}
        alt={""}
        width={1000}
        height={1000}
        className="w-[35vw]"
      />{" "}
      <input
        id="username"
        type="text"
        value={user.username}
        onChange={(e) => setUser({ ...user, username: e.target.value })}
        placeholder="Username"
        className="outline-0 border border-[rgba(255,255,255,0.6)] rounded-lg px-[4vw] py-[2vh] w-[70vw]"
      />
      <input
        id="Email"
        type="text"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        placeholder="Email"
        className="outline-0 border border-[rgba(255,255,255,0.6)] rounded-lg px-[4vw] py-[2vh] w-[70vw]"
      />
      <input
        id="password"
        type="password"
        value={user.password}
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        placeholder="Password"
        className="outline-0 border border-[rgba(255,255,255,0.6)] rounded-lg px-[4vw] py-[2vh] w-[70vw]"
      />
      <Link href="/login" className="text-[rgba(255,255,255,0.6)]">
        Already have an account? Sign In
      </Link>
      <div className="w-full flex items-center justify-center ">
        <button
          className={"bg-[#A2252B] px-[20vw] py-[2vh] rounded-lg w-[70vw]"}
          onClick={onSignup}
        >
          PROCEED
        </button>
      </div>
    </div>
  );
}
