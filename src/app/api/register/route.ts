// src/app/api/register/route.ts
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import User from '@/models/User';
import { connectToDB } from '@/lib/mongodb';

export async function POST(req: Request) {
  const { email, password } = await req.json();
  await connectToDB();

  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return NextResponse.json({ message: 'Email already exists.' }, { status: 400 });
    }

    const hashed = await bcrypt.hash(password, 12);
    await User.create({ email, password: hashed, role: 'user' });

    return NextResponse.json({ message: 'Registered.' }, { status: 200 });
  } catch (err) {
    console.error('[REGISTER] Server error:', err);
    return NextResponse.json({ message: 'Server error.' }, { status: 500 });
  }
}
