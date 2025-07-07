// src/app/dashboard/page.tsx
'use client';
import { useSession } from 'next-auth/react';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  if (status === 'loading') return <p>Loading...</p>;
  if (!session) return <p>Please sign in to view your dashboard.</p>;

  return <div>Hello, {session.user.email}! You are a {session.user.role}</div>;
}
