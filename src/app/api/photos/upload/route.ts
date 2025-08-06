// app/api/photos/upload/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { v2 as cloudinary } from "cloudinary";
import { connectMongo } from "@/lib/mongodb";
import Photo from "@/models/Photo";
import sanitizeHtml from "sanitize-html";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

export const POST = async (req: NextRequest) => {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  if (!token || !token.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Convert file to base64 buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = buffer.toString("base64");
    const mimeType = file.type;
    const dataUri = `data:${mimeType};base64,${base64}`;

    // Upload to Cloudinary
    const uploadRes = await cloudinary.uploader.upload(dataUri, {
      folder: "photos",
    });

    // Sanitize text fields
    const title = sanitizeHtml(formData.get("title")?.toString() || "");
    const tags = sanitizeHtml(formData.get("tags")?.toString() || "")
      .split(",")
      .map((tag) => tag.trim());

    await connectMongo();

    // ✅ Store name + email in userId field
    const newPhoto = new Photo({
      title,
      url: uploadRes.secure_url,
      tags,
      userId: {
        name: token?.name || "Anonymous",
        email: token?.email,
      },
    });

    await newPhoto.save();

    return NextResponse.json({ success: true, photo: newPhoto });
  } catch (err: any) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
};
