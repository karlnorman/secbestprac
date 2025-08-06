// /app/api/testdb/route.ts

import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function GET() {
  try {
    await connectToDB();
    const user = await User.findOne({ email: "zokaygo@gmail.com" });
    return NextResponse.json({ user });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
