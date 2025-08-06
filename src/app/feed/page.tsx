"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Photo {
  _id: string;
  url: string;
  title: string;
  userId: {
    name: string;
    email: string;
  };
}

export default function FeedPage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const res = await fetch("/api/photos");
        if (!res.ok) throw new Error("Failed to fetch photos");
        const data = await res.json();
        setPhotos(data);
      } catch (err: any) {
        setError(err.message);
      }
    };

    fetchPhotos();
  }, []);

  if (error) return <p className="text-center text-red-600">{error}</p>;

  return (
    <div className="p-6">
      {/* ✅ Centered Page Title */}
      <h1 className="text-4xl font-bold text-center mb-8">Shared Photos</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {photos.map((photo) => (
          <div key={photo._id} className="rounded shadow p-4">
            <img
              src={photo.url}
              alt={photo.title}
              className="w-full rounded mb-2"
            />
            <h2 className="text-lg font-bold">{photo.title}</h2>

            <Link
              href={`/photo/${photo._id}`}
              className="text-blue-600 underline block mt-1"
            >
              View
            </Link>

            <p className="text-sm text-gray-500 mt-4">
              Uploaded by:{" "}
              {photo.userId?.name?.trim() && photo.userId?.email ? (
                <Link
                  href={`/profile/${encodeURIComponent(photo.userId.email)}`}
                  className="text-blue-500 hover:underline"
                >
                  {photo.userId.name}
                </Link>
              ) : (
                "Anonymous"
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
