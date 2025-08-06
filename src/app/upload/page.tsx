"use client";

import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function UploadPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (status === "loading") return <p>Loading...</p>;

  // ✅ Not signed in
  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-8">
        <Image src="/mylogo.png" alt="Logo" width={200} height={200} priority />
        <h1 className="text-3xl font-bold">Please log in to upload photos</h1>
        <p className="text-gray-600">You are not signed in.</p>
        <div className="flex space-x-4">
          <button
            onClick={() => signIn()}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Sign In
          </button>

          <button
            onClick={() => router.push("/register")}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Register
          </button>

          <button
            onClick={() => router.push("/reset-password")}
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
          >
            Reset Password
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);
    formData.append("title", title);
    formData.append("tags", tags);

    await fetch("/api/photos/upload", {
      method: "POST",
      body: formData,
      credentials: "include",
    });

    setSubmitted(true);
  };

  const resetForm = () => {
    setFile(null);
    setTitle("");
    setTags("");
    setSubmitted(false);
  };

  return (
    <div className="p-6 min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-center mb-8">Photo Upload</h1>

      {submitted ? (
        <div className="text-center space-y-6">
          <p className="text-green-600 text-lg font-semibold">
            ✅ Your photo has been submitted and is awaiting approval.
          </p>
          <p className="text-gray-600">
            It will appear on the feed once approved by an admin.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={resetForm}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Upload Another Photo
            </button>

            <button
              onClick={() => router.push("/feed")}
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
            >
              View Shared Photos
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="max-w-md w-full p-6 space-y-4 border rounded shadow"
        >
          <h2 className="text-xl font-semibold mb-2">Upload Photo</h2>

          <div className="w-full">
            <label
              htmlFor="file-upload"
              className="block w-full bg-blue-600 text-white text-center py-2 rounded cursor-pointer hover:bg-blue-700 transition"
            >
              {file ? `Selected: ${file.name}` : "Choose Photo to Upload"}
            </label>
            <input
              id="file-upload"
              type="file"
              required
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="hidden"
            />
          </div>

          <input
            type="text"
            placeholder="Title"
            required
            className="w-full border p-2 rounded"
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Tags (comma-separated)"
            className="w-full border p-2 rounded"
            onChange={(e) => setTags(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 transition"
          >
            Upload
          </button>
        </form>
      )}
    </div>
  );
}
