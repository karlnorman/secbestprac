'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function ResetTokenPage({ params }: { params: { token: string } }) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    const res = await fetch('/api/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: params.token, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      setMessage(data.message || 'Reset failed');
    } else {
      setMessage('Password reset successful!');
      setTimeout(() => router.push('/login'), 2000);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen px-4">
      <form onSubmit={handleReset} className="space-y-4 max-w-sm w-full">
        <h2 className="text-2xl font-bold text-center">Reset Password</h2>

        <input
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Reset Password
        </button>

        {message && <p className="text-sm text-center text-gray-600">{message}</p>}
      </form>
    </div>
  );
}
