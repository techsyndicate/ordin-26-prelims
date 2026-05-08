"use client";

import { useState } from "react";

export default function CreateEventForm({ userId }: { userId: string }) {
  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [codename, setCodename] = useState("");

  const createEvent = async () => {
    try {
      const response = await fetch("/api/events/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, tagline, codename, userId }),
      });

      const data = await response.json();
      // console.log(data);
    } catch (error) {
      console.error("Error creating event:", error);
    }
  };

  return (
    <>
      <input
        type="text"
        placeholder="ticket name"
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="ticket tagline"
        onChange={(e) => setTagline(e.target.value)}
      />
      <input
        type="text"
        placeholder="ticket codename"
        onChange={(e) => setCodename(e.target.value)}
      />
      <button onClick={() => createEvent()}>Click me to create event</button>
    </>
  );
}
