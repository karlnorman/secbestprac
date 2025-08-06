// src/app/api/reset-password/route.ts

import { NextResponse } from "next/server";
import crypto from "crypto";
import { connectToDB } from "@/lib/mongodb";
import User from "@/models/User";
import Token from "@/models/Token";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { token, password } = await req.json(); // token from client
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    await connectToDB();

    const tokenDoc = await Token.findOne({ token: hashedToken });

    if (!tokenDoc || tokenDoc.expiresAt < new Date()) {
      return NextResponse.json(
        { message: "Invalid or expired token." },
        { status: 400 }
      );
    }

    const user = await User.findOne({ email: tokenDoc.email });
    if (!user) {
      return NextResponse.json({ message: "User not found." }, { status: 404 });
    }

    // ✅ Hash the new password before saving
    const hashedPassword = await bcrypt.hash(password, 12);
    user.password = hashedPassword;
    await user.save();

    await Token.deleteOne({ _id: tokenDoc._id }); // clean up token

    return NextResponse.json({ message: "Password reset successful." });
  } catch (err) {
    console.error("Reset error:", err);
    return NextResponse.json(
      { message: "Something went wrong." },
      { status: 500 }
    );
  }
}
