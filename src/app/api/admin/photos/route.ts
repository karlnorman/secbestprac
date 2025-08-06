// app/api/admin/photos/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import Photo from "@/models/Photo";
import { connectMongo } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/auth";

const secret = process.env.NEXTAUTH_SECRET!;
const photos = await Photo.find().populate("userId", "email");

async function isAdmin(req: NextRequest) {
  const token = await getToken({ req, secret });
  return token?.role === "admin";
}

export async function GET(req: NextRequest) {
  await connectMongo();

  if (!(await isAdmin(req)))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const pendingPhotos = await Photo.find({ approved: false }).populate(
    "userId",
    "email"
  );
  const approvedPhotos = await Photo.find({ approved: true }).populate(
    "userId",
    "email"
  );

  return NextResponse.json({ pendingPhotos, approvedPhotos });
}

export async function PATCH(req: NextRequest) {
  await connectMongo();

  if (!(await isAdmin(req)))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id, approved } = await req.json();
  await Photo.findByIdAndUpdate(id, { approved });
  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  await connectMongo();

  if (!(await isAdmin(req)))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await req.json();
  await Photo.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
