// app/profile/[email]/page.tsx

import { notFound } from "next/navigation";
import { connectToDB } from "@/lib/mongodb";
import User from "@/models/User";

interface Props {
  params: {
    email: string;
  };
}

export default async function UserProfilePage({ params }: Props) {
  const email = decodeURIComponent(params.email);

  await connectToDB();

  const user = await User.findOne({ email }).lean();
  if (!user) return notFound();

  // ✅ Fetch user photos from API route
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/users/${email}/photos`,
    { cache: "no-store" }
  );

  if (!res.ok) return notFound();

  const photos = await res.json();

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-10">
      <div className="bg-black text-white shadow-md rounded p-6">
        <h1 className="text-3xl font-bold mb-4">Uploader Profile</h1>

        <p className="text-lg">
          <strong>Name:</strong> {user.name || "Unnamed"}
        </p>
        <p className="text-lg">
          <strong>Email:</strong> {user.email}
        </p>
        <p className="text-lg mt-4">
          <strong>Bio:</strong> {user.bio || "No bio provided."}
        </p>
      </div>

      <div className="mt-6">
        <a
          href="/feed"
          className="text-blue-600 hover:underline text-sm inline-block"
        >
          ← Back to Photos
        </a>
      </div>
    </div>
  );
}
