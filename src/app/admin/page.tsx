"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated" && session?.user.role !== "admin") {
      router.replace("/unauthorized");
    } else if (status === "unauthenticated") {
      router.replace("/unauthorized");
    }
  }, [session, status, router]);

  if (status === "loading")
    return <p className="p-8 text-center">Loading...</p>;

  if (!session || (session.user as any).role !== "admin") {
    return (
      <div className="p-8 text-center text-red-600">
        Access Denied. Admins only.
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen px-4 space-y-6 text-blue-700">
      <h1 className="text-2xl font-bold">
        Welcome, {session.user.email}! You are an{" "}
        <span className="text-green-600">Admin</span>.
      </h1>

      <div className="space-x-4">
        <button
          onClick={() => router.push("/")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Back to Home
        </button>

        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
