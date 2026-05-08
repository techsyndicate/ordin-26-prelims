"use client";

export default function BuyTickets({ userId }: { userId: string }) {
  const buyTickets = async () => {
    try {
      const response = await fetch("/api/events/getTickets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId }),
      });

      const data = await response.json();
      // console.log(data);
    } catch (error) {
      console.error("Error creating event:", error);
    }
  };

  return (
    <>
      <button onClick={() => buyTickets()}>Click me to buy tickets</button>
    </>
  );
}
