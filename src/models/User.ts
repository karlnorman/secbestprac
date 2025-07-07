// src/models/User.ts

import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: String,
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  rresetToken: String,
  resetTokenExpiry: Number,
 });

export default mongoose.models.User || mongoose.model('User', UserSchema);
