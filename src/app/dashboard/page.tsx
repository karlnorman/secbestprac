"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import escapeHtml from "escape-html";

export default function DashboardPage() {
  const { data: session, status, update } = useSession(); // update for manual refetch
  const router = useRouter();
  const [forceRefresh, setForceRefresh] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // Optional: Manually force a session update on mount
  useEffect(() => {
    update(); // triggers session refresh
  }, []);

  if (status === "loading") return <p>Loading...</p>;
  if (!session) return null;

  const { user } = session;

  return (
    <div className="max-w-xl mx-auto p-6 bg-black shadow-md rounded mt-10">
      <h1 className="text-2xl font-bold mb-4">
        Welcome, {escapeHtml(user.name || "User")}!
      </h1>

      <p className="text-yellow-500">Email: {user.email}</p>

      <p className="mb-2">
        <strong>Bio:</strong> {escapeHtml(user.bio || "No bio provided.")}
      </p>

      <div className="flex space-x-4 mt-4">
        <button
          onClick={() => router.push("/update")}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Update
        </button>

        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
