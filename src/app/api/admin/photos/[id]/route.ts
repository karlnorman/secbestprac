// src/app/api/admin/photos/[id]/route.ts

import { NextRequest, NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb"; // ✅ Add this
import Photo from "@/models/Photo"; // ✅ Add this

// PATCH = Approve
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  await connectMongo();
  const { approved } = await req.json();
  await Photo.findByIdAndUpdate(params.id, { approved });
  return NextResponse.json({ success: true });
}

// DELETE = Remove photo
export async function DELETE(
  _: NextRequest,
  { params }: { params: { id: string } }
) {
  await connectMongo();
  await Photo.findByIdAndDelete(params.id);
  return NextResponse.json({ success: true });
}
