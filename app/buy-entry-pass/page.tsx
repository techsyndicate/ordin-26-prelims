import React, { Suspense } from "react";
import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { getUser } from "@/utils/getUser";
import BuyPageClient from "../components/BuyPage/BuyPageClient";

async function BuyEntryPass() {
  await connect();
  const tokenData = await getUser();
  const userRaw = tokenData ? await User.findById(tokenData.id).lean() : null;
  const user = userRaw ? JSON.parse(JSON.stringify(userRaw)) : null;

  return (
    <div className="p-[9vw]">
      <Suspense fallback={<div>Loading...</div>}>
        <BuyPageClient user={user} />
      </Suspense>
    </div>
  );
}

export default BuyEntryPass;
