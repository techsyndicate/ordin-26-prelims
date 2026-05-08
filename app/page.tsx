import { getUser } from "@/utils/getUser";
import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import HomePageClient from "./components/HomePageClient";
import { redirect } from "next/navigation";

async function HomePage() {
  await connect();
  const tokenData = await getUser();
  const userRaw = tokenData ? await User.findById(tokenData.id).lean() : null;
  const user = userRaw ? JSON.parse(JSON.stringify(userRaw)) : null;

  if (!user) {
    redirect("/login");
  }

  const tickets = user?.tickets || [];
  // console.log("user:", user);

  return <HomePageClient user={user} tickets={tickets} />;
}

export default HomePage;
