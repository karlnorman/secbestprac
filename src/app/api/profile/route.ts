// src/app/api/profile/route.ts

import { NextRequest, NextResponse } from "next/server";
import validator from "validator";
import crypto from "crypto";
import { connectToDB } from "@/lib/mongodb";
import escapeHtml from "escape-html";

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY!.padEnd(32, "0").slice(0, 32); // must be 32 bytes

function encrypt(text: string): string {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(
    "aes-256-cbc",
    Buffer.from(ENCRYPTION_KEY),
    iv
  );
  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");
  return iv.toString("hex") + ":" + encrypted;
}

export async function POST(req: NextRequest) {
  const { name, email, bio } = await req.json();

  const errors: string[] = [];
  if (!/^[A-Za-z\s]{3,50}$/.test(name)) errors.push("Invalid name.");
  if (!validator.isEmail(email)) errors.push("Invalid email.");
  if (bio.length > 500 || /[<>{}]/.test(bio)) errors.push("Invalid bio.");

  if (errors.length) {
    return NextResponse.json({ message: errors.join(" ") }, { status: 400 });
  }

  const sanitizedName = validator.escape(name.trim());
  const sanitizedEmail = validator.normalizeEmail(email.trim())!;
  const sanitizedBio = validator.escape(bio.trim());

  const encryptedEmail = encrypt(sanitizedEmail);
  const encryptedBio = encrypt(sanitizedBio);

  const db = await connectToDB();
  const users = db.collection("users");

  await users.updateOne(
    { email: sanitizedEmail },
    {
      $set: {
        name: sanitizedName,
        email: encryptedEmail,
        bio: encryptedBio,
        updatedAt: new Date(),
      },
    },
    { upsert: true }
  );

  return NextResponse.json({ message: "Profile updated successfully." });
}
