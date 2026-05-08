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
  const [loading, setLoading] = React.useState(false);
  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });

  const onLogin = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/login", user);
      router.push("/");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.log("Login failed", error.message);
      const notyf = new Notyf();
      notyf.error(
        error.response?.data?.error || error.message || "Login failed",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 gap-[2vh]">
      <Image
        src={"/login.png"}
        alt={""}
        width={1000}
        height={1000}
        className="w-[35vw]"
      />{" "}
      <input
        id="email"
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
      <Link href="/signup" className="text-[rgba(255,255,255,0.6)]">
        Don&apos;t have an account? Sign Up
      </Link>
      <div className="w-full flex items-center justify-center">
        <button
          className={"bg-[#A2252B] px-[20vw] py-[2vh] rounded-lg w-[70vw]"}
          onClick={onLogin}
        >
          PROCEED
        </button>
      </div>
    </div>
  );
}
