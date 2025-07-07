import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { connectToDB } from '@/lib/mongodb';
import User from '@/models/User';
import Token from '@/models/Token';
import bcrypt from 'bcryptjs';

export async function POST(req: Request, { params }: { params: { token: string } }) {
  try {
    const { password } = await req.json();
    await connectToDB();

    const hashedToken = crypto.createHash('sha256').update(params.token).digest('hex');
const tokenDoc = await Token.findOne({ token: hashedToken });


if (!tokenDoc || tokenDoc.expiresAt < new Date()) {
    return NextResponse.json({ message: 'Invalid or expired token.' }, { status: 400 });
  }
  

    const user = await User.findById(tokenDoc.userId);
    if (!user) {
      return NextResponse.json({ message: 'User not found.' }, { status: 404 });
    }

    // ✅ Hash the new password before saving
    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    await user.save();

    // ✅ Delete the token after successful reset
    await Token.deleteOne({ _id: tokenDoc._id });

    return NextResponse.json({ message: 'Password reset successful.' });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Something went wrong.' }, { status: 500 });
  }
}
