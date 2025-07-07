'use client';

import { useState } from 'react';

export default function RequestResetPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await fetch('/api/request-reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        setMessage('Something went wrong. Try again.');
        return;
      }

      const data = await res.json();
      setMessage(data.message || 'Check your email for the reset link.');
    } catch (err) {
      setMessage('Server error. Please try again later.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen px-4">
      <form onSubmit={handleSubmit} className="space-y-4 max-w-sm w-full">
        <h2 className="text-2xl font-bold text-center">Reset Password</h2>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Send Reset Link
        </button>

        {message && <p className="text-sm text-center text-gray-600">{message}</p>}
      </form>
    </div>
  );
}
