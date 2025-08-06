"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gray-900 text-white shadow">
      <div className="flex space-x-4">
        <Link
          href="/"
          className={`hover:text-blue-300 font-semibold ${
            pathname === "/" ? "text-blue-400 underline" : ""
          }`}
        >
          Home
        </Link>

        <Link
          href="/upload"
          className={`hover:text-blue-300 ${
            pathname === "/upload" ? "text-blue-400 underline" : ""
          }`}
        >
          Upload
        </Link>

        <Link
          href="/feed"
          className={`hover:text-blue-300 ${
            pathname === "/feed" ? "text-blue-400 underline" : ""
          }`}
        >
          Feed
        </Link>
      </div>

      <div className="flex items-center space-x-4">
        {session ? (
          <>
            {(session.user as any).role === "admin" && (
              <Link
                href="/admin/gallery"
                className={`bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition ${
                  pathname === "/admin/gallery" ? "ring-2 ring-white" : ""
                }`}
              >
                Go to Admin Dashboard
              </Link>
            )}

            <Link
              href="/dashboard"
              className={`hover:text-blue-300 border-1 px-4 py-2 rounded font-semibold ${
                pathname === "/dashboard" ? "text-blue-400 underline" : ""
              }`}
            >
              My Profile
            </Link>

            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              Sign Out
            </button>
          </>
        ) : (
          <Link
            href="/login"
            className={`bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded ${
              pathname === "/login" ? "ring-2 ring-white" : ""
            }`}
          >
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}
