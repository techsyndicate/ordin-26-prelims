import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

interface TokenData {
  id: string;
  username: string;
  email: string;
  iat?: number;
  exp?  : number;
}

export async function getUser(): Promise<TokenData | null> {
  try {
    const allCookies = await cookies();
    const token = allCookies.get("token")?.value;
    if (!token) {
      return null;
    }

    const decodedToken = jwt.verify(
      token,
      process.env.TOKEN_SECRET!,
    ) as TokenData;

    return decodedToken;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("invalid token:", error.message);
    return null;
  }
}
