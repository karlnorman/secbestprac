// scripts/seed-admin.ts

import { connectToDB } from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import User from "@/models/User";

async function seedAdmin() {
  await connectToDB();

  const hashed = await bcrypt.hash("asd", 12);

  const existing = await User.findOne({ email: "zokaygo@gmail.com" });
  if (existing) {
    console.log("User already exists.");
    return;
  }

  await User.create({
    email: "zokaygo@gmail.com",
    password: hashed,
    name: "zokaygo",
    role: "admin",
  });

  console.log("✅ Admin created.");
}

seedAdmin();
