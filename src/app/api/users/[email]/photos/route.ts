// app/api/users/[email]/photos/route.ts

import { NextRequest } from "next/server";
import { connectToDB } from "@/lib/mongodb";
import Photo from "@/models/Photo";

export async function GET(
  req: NextRequest,
  { params }: { params: { email: string } }
) {
  try {
    await connectToDB();

    const email = decodeURIComponent(params.email);
    const photos = await Photo.find({ "userId.email": email }).sort({
      createdAt: -1,
    });

    return new Response(JSON.stringify(photos), { status: 200 });
  } catch (err) {
    return new Response("Failed to fetch user photos", { status: 500 });
  }
}
