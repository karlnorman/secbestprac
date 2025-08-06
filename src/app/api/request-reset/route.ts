// src/app/api/request-reset/route.ts

import { NextResponse } from "next/server";
import crypto from "crypto";
import { connectToDB } from "@/lib/mongodb";
import User from "@/models/User";
import Token from "@/models/Token";
import sendEmail from "@/lib/sendEmail"; // make sure this file exists

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    console.log("Email received:", email); // ✅ Log email input

    await connectToDB();

    const user = await User.findOne({ email });
    console.log("User found:", user); // ✅ Log fetched user (can be null)

    if (!user) {
      return NextResponse.json({
        message: "If that email exists, a reset link has been sent.",
      });
    }

    // Clean up old tokens
    await Token.deleteMany({ userId: user._id });

    const rawToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await Token.create({
      email,
      token: hashedToken,
      userId: user._id, // ✅ Add this
      expiresAt,
    });

    const resetUrl = `${process.env.NEXTAUTH_URL}/reset/${rawToken}`;
    console.log("Reset URL:", resetUrl); // ✅ Log generated reset URL

    const message = `Reset your password: ${resetUrl}`;
    await sendEmail(user.email, "Password Reset Request", message);

    console.log("Email received:", email);
    console.log("User found:", user);
    console.log("Reset URL:", resetUrl);

    return NextResponse.json({ message: "Reset link sent to your email." });
  } catch (err) {
    console.error("Reset Request Error:", err); // ✅ Catch-all error log
    return NextResponse.json(
      { message: "Something went wrong. Try again." },
      { status: 500 }
    );
  }
}
