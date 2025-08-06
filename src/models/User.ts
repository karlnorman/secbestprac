import mongoose, { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String },
    name: { type: String },
    role: { type: String, default: "user" },
    resetToken: { type: String },
    resetTokenExpiry: { type: Number },
    bio: { type: String },
  },
  { timestamps: true }
);

// ✅ Prevent model overwrite in dev
const User = models.User || model("User", UserSchema);

export default User;
