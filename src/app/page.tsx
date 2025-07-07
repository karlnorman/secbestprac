// src/app/page.tsx

'use client';

import { useSession, signOut, signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    console.log('Session status:', status);
    console.log('Session data:', session);
  }, [session, status]);


  if (status === 'loading') return <div className="p-8 text-center">Loading...</div>;

  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4">
        <h1 className="text-3xl font-bold">Welcome to the App</h1>
        <p className="text-gray-600">You are not signed in.</p>

        <div className="flex space-x-4">
          <button
            onClick={() => signIn()} 
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Sign In
          </button>

          <button
            onClick={() => router.push('/register')}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Register
          </button>

          <button
            onClick={() => router.push('/reset-password')}
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
          >
            Reset Password
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold mb-2">Welcome, {session.user?.email}</h1>
      <p className="mb-4">
        You are signed in as the page's {' '}
        <span className="font-semibold">{(session.user as any).role}.</span>
      </p>

      <div className="flex flex-wrap gap-4">
        {session.user && (session.user as any).role === 'admin' && (
          <button
            onClick={() => router.push('/admin')}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Go to Admin Dashboard
          </button>
        )}

        <button
          onClick={() => router.push('/profile')}
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
        >
          Go to Profile
        </button>

        <button
          onClick={() => signOut()}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
