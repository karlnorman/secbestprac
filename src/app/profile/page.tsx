// src/app/profile/page.tsx

'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';


export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.replace('/unauthorized');
    }
  }, [status, router]);


  if (status === 'loading') {
    return <div className="p-8 text-center">Loading profile...</div>;
  }

  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4">
        <p className="text-lg">You are not signed in.</p>
        <button
          onClick={() => router.push('/login')}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Go to Login
        </button>
      </div>
    );
  }

  const user = session.user;

  return (
    <div className="flex flex-col items-center justify-center h-screen px-4">
      <div className="bg-white shadow-md rounded p-6 w-full max-w-md space-y-4  text-blue-600">
        <h1 className="text-2xl font-semibold text-center  text-blue-600">Your Profile</h1>

        <div className="space-y-2">
          <p>
            <span className="font-medium  text-blue-600">Email:</span> {user?.email}
          </p>
          <p>
            <span className="font-medium  text-blue-600">Role:</span>{' '}
            {(user as any)?.role || 'user' }
          </p>
          <p>
            <span className="font-medium  text-blue-600">User ID:</span> {(user as any)?.id}
          </p>
        </div>

        <button
  onClick={() => router.back()}
  className="w-full mt-4 bg-yellow-600 text-white py-2 rounded hover:bg-yellow-700 transition"
>
  Back
</button>

      </div>
    </div>
  );
}
