// app/admin/gallery/page.tsx

"use client";

import { useEffect, useState } from "react";

interface Photo {
  _id: string;
  url: string;
  title: string;
  userId?: {
    _id: string;
    email: string;
    role?: string;
  };
}

export default function AdminGalleryPage() {
  const [pending, setPending] = useState<Photo[]>([]);
  const [approved, setApproved] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPhotos = async () => {
      const res = await fetch("/api/admin/photos");
      if (!res.ok) return console.error("Unauthorized or failed");

      const data = await res.json();
      setPending(data.pendingPhotos);
      setApproved(data.approvedPhotos);
      setLoading(false);
    };

    fetchPhotos();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6 space-y-8">
      <section>
        <h2 className="text-2xl font-bold mb-4">🟡 To Be Approved</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pending.map((photo) => (
            <div key={photo._id} className="border p-3 rounded shadow">
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full rounded mb-2 cursor-pointer hover:scale-105 transition"
                onClick={() => window.open(photo.url, "_blank")}
              />

              <p className="font-semibold">{photo.title}</p>
              <p className="text-sm text-gray-500">
                Uploader:{" "}
                {typeof photo.userId === "object" && "email" in photo.userId
                  ? photo.userId.email
                  : "Unknown"}
              </p>
              <pre className="text-xs bg-gray-100 p-2 rounded">
                {JSON.stringify(photo.userId, null, 2)}
              </pre>

              <div className="flex gap-2 mt-2">
                <button
                  className="bg-green-600 text-white px-3 py-1 rounded"
                  onClick={() => handleApproval(photo._id, true)}
                >
                  Approve
                </button>
                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => handleDelete(photo._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-700 mt-10">
          ✅ Approved Uploads
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {approved.map((photo) => (
            <div key={photo._id} className="border p-2 rounded">
              <img
                src={photo.url}
                alt={photo.title}
                className="rounded mb-1 cursor-pointer hover:scale-105 transition"
                onClick={() => window.open(photo.url, "_blank")}
              />

              <p className="text-sm font-medium">{photo.title}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// Handle approve
async function handleApproval(id: string, approved: boolean) {
  await fetch(`/api/admin/photos/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ approved }),
    headers: { "Content-Type": "application/json" },
  });
  window.location.reload();
}

// Handle delete
async function handleDelete(id: string) {
  await fetch(`/api/admin/photos/${id}`, { method: "DELETE" });
  window.location.reload();
}
