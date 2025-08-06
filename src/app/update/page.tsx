"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, getSession } from "next-auth/react";

export default function UpdateDashboard() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [updated, setUpdated] = useState(false);
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    bio: string;
  }>({
    name: "",
    email: "",
    bio: "",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    if (session?.user) {
      setFormData({
        name: session.user.name || "",
        email: session.user.email || "",
        bio: session.user.bio || "",
      });
    }
  }, [session]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/user/update", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.name,
        bio: formData.bio,
      }),
      cache: "no-store",
    });

    const data = await res.json();

    if (res.ok) {
      // Force session refresh
      const updatedSession = await getSession();
      if (updatedSession) {
        setUpdated(true);
        setMessage("✅ Your profile was successfully updated.");
        setTimeout(() => router.push("/update"), 1000);
      }
    } else {
      setMessage(data.error || "Something went wrong.");
    }
  };

  if (status === "loading") return <p className="p-4">Loading session...</p>;
  if (!session) return <p className="p-4 text-red-600">Not signed in.</p>;

  if (updated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <div className="max-w-md space-y-6">
          <h1 className="text-2xl font-semibold text-green-600">{message}</h1>
          <p className="text-gray-600">
            You can now continue using the platform. What would you like to do?
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => router.push("/upload")}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
            >
              Upload a Photo
            </button>
            <button
              onClick={() => router.push("/feed")}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              View Shared Photos
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 mt-10 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Update Your Profile</h1>

      {message && <p className="text-red-600 mb-4">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          placeholder="Nickname"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          name="email"
          type="email"
          value={formData.email}
          readOnly
          className="w-full p-2 border rounded bg-gray-100 text-gray-500 cursor-not-allowed"
        />

        <textarea
          name="bio"
          placeholder="Short Bio (max 500 chars)"
          value={formData.bio}
          onChange={handleChange}
          maxLength={500}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Update Profile
        </button>
      </form>
    </div>
  );
}
