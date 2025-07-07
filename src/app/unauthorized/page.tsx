// src/app/unauthorized/page.tsx

'use client';

import { useRouter } from 'next/navigation';

export default function UnauthorizedPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-4 px-4 text-center">
      <h1 className="text-3xl font-bold text-red-600">Unauthorized Access</h1>
      <p className="text-gray-700">You don’t have permission to view this page.</p>

      <div className="flex space-x-4">
        <button
          onClick={() => router.push('/')}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Back to Home
        </button>
        <button
          onClick={() => router.push('/login')}
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}
