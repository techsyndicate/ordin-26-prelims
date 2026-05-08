import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { isMobile } from "@/utils/isMobile";
import { headers } from "next/headers";

const helveticaNeue = localFont({
  src: [
    {
      path: "./fonts/HelveticaNeueUltraLight.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./fonts/HelveticaNeueLight.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/HelveticaNeueRoman.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/HelveticaNeueMedium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/HelveticaNeueBold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/HelveticaNeueHeavy.otf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./fonts/HelveticaNeueBlack.otf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-helvetica-neue",
});

export const metadata: Metadata = {
  title: "Shady Studios",
  description: "Created by Disney in collaboration with Eminem.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const userAgent = (await headers()).get("user-agent") || "";
  const mobileCheck = isMobile(userAgent);
  if (!mobileCheck) {
    return (
      <html lang="en">
        <body
          className={`${helveticaNeue.variable} ${helveticaNeue.className} font-light antialiased w-full h-full flex flex-col items-center justify-center`}
        >
          <h1 className="text-[15vw] text-[#A2252B] font-black mb-0">400</h1>
          <div className="text-xl text-center">
            This website can only be opened on a Mobile device.
          </div>
        </body>
      </html>
    );
  }
  return (
    <html
      lang="en"
      className={`${helveticaNeue.variable} ${helveticaNeue.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans" style={{}}>
        {children}
      </body>
    </html>
  );
}
