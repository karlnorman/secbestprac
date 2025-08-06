// /api/user/update/route.ts

import { getToken } from "next-auth/jwt";
import User from "@/models/User";
import { connectToDB } from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req: NextRequest) {
  try {
    await connectToDB();
    const token = await getToken({ req });

    if (!token || !token.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, bio } = await req.json();

    const user = await User.findByIdAndUpdate(
      token.id,
      { name, bio },
      { new: true }
    );

    return NextResponse.json({ message: "Updated successfully", user });
  } catch (err) {
    console.error("Update Error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
