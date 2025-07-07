// src/models/Token.ts

import mongoose, { Schema, Document, models } from 'mongoose';

export interface IToken extends Document {
  userId: string;
  token: string;
  expiresAt: Date; // corrected to match schema
  email: string;
}

const tokenSchema = new Schema({
  email: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  token: { type: String, required: true },
  expiresAt: { type: Date, required: true },
});

const Token = models.Token || mongoose.model<IToken>('Token', tokenSchema);
export default Token;
