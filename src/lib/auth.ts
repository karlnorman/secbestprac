// lib/auth.ts

import { getToken } from "next-auth/jwt";
import { NextRequest } from "next/server";

export async function authenticate(req: NextRequest) {
  const secret = process.env.NEXTAUTH_SECRET!;
  const token = await getToken({ req, secret });
  if (!token || !token.sub) {
    throw new Error("Unauthorized");
  }
  return token.sub;
}
