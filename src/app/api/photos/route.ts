// app/api/photos/route.ts

import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import Photo from "@/models/Photo";

export async function GET() {
  try {
    await connectMongo();
    console.log("📷 Fetching photos...");

    // ✅ Populate the userId field with name and email
    const photos = await Photo.find({ approved: true }).populate(
      "userId",
      "name email"
    );

    console.log("✅ Found", photos.length, "photos");
    return NextResponse.json(photos);
  } catch (err) {
    console.error("[GET /api/photos] Error:", err);
    return NextResponse.json(
      { error: "Failed to fetch photos" },
      { status: 500 }
    );
  }
}
