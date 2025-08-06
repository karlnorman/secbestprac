"use client";

import { useEffect, useState } from "react";

interface Photo {
  _id: string;
  url: string;
  title: string;
  approved: boolean;
}

export default function AdminPhotoPage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [error, setError] = useState("");

  const fetchPhotos = async () => {
    const res = await fetch("/api/admin/photos");
    if (!res.ok) {
      setError("Unauthorized or failed to fetch");
      return;
    }
    const data = await res.json();
    setPhotos(data);
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const handleApprove = async (id: string, approved: boolean) => {
    await fetch("/api/admin/photos", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, approved }),
    });
    fetchPhotos();
  };

  const handleDelete = async (id: string) => {
    await fetch("/api/admin/photos", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    fetchPhotos();
  };

  if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Admin Photo Moderation</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {photos.map((photo) => (
          <div key={photo._id} className="border rounded p-4 shadow">
            <img
              src={photo.url}
              alt={photo.title}
              className="w-full rounded mb-2"
            />
            <h2 className="text-lg font-semibold">{photo.title}</h2>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleApprove(photo._id, !photo.approved)}
                className={`px-3 py-1 rounded text-white ${
                  photo.approved ? "bg-yellow-500" : "bg-green-600"
                }`}
              >
                {photo.approved ? "Revoke" : "Approve"}
              </button>
              <button
                onClick={() => handleDelete(photo._id)}
                className="px-3 py-1 rounded bg-red-600 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
