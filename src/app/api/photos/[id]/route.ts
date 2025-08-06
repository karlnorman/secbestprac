// src/app/api/photos/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb"; // make sure this is a named import
import Photo from "@/models/Photo";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  await connectMongo();

  console.log("📸 Photo ID param:", params.id);

  try {
    const photo = await Photo.findById(params.id).populate(
      "userId",
      "email role"
    );

    if (!photo) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(photo);
  } catch (err: any) {
    console.error("❌ Photo fetch error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
