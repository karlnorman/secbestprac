// src/app/photo/[photoId]/page.tsx

import { notFound } from "next/navigation";

export default async function PhotoDetail({
  params,
}: {
  params: { photoId: string };
}) {
  const photoId = params.photoId;

  if (!photoId) return notFound();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/photos/${photoId}`,
    { cache: "no-store" } // optional: disables caching
  );

  if (!res.ok) return notFound();

  const photo = await res.json();

  return (
    <div className="max-w-3xl mx-auto p-6">
      <img
        src={photo.url}
        alt={photo.title}
        className="rounded w-full mb-4 shadow"
      />
      <h2 className="text-2xl font-bold mb-2">{photo.title}</h2>
      <p className="text-gray-600">{photo.description}</p>
      <p className="text-sm text-blue-600 mt-2">
        Tags: {photo.tags?.join(", ")}
      </p>
      <p className="text-sm text-gray-500 mt-4">
        Uploaded by: {photo.userId?.email}
      </p>
    </div>
  );
}
