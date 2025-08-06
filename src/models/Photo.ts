import mongoose, { Schema, Document, model, models } from "mongoose";

export interface IPhoto extends Document {
  userId: mongoose.Types.ObjectId;
  url: string;
  title?: string;
  description?: string;
  tags?: string[];
  createdAt: Date;
  likes: number;
  approved: boolean;
}

const PhotoSchema = new mongoose.Schema(
  {
    title: String,
    url: String,
    userId: {
      name: String,
      email: String,
    },
    tags: [String],
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Photo || mongoose.model("Photo", PhotoSchema);
