import mongoose from "mongoose";
import { MongoClient } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI!;
const DB_NAME = "test"; // Replace with your actual DB name

// ---------------------------
// 1. Mongoose Connection (isConnected flag)
// ---------------------------

let isConnected = false; // Prevent duplicate connections

// ✅ NEW VERSION for Mongoose — `connectToDB` alias
export const connectToDB = async () => {
  if (isConnected) return;

  try {
    const db = await mongoose.connect(MONGODB_URI, {
      dbName: DB_NAME, // Make sure this is correct
      bufferCommands: false,
    });

    isConnected = true;
    console.log("✅ Mongoose connected to:", db.connection.name);
  } catch (err) {
    console.error("❌ Mongoose connection failed:", err);
    throw err;
  }
};

// ✅ Alias for backwards compatibility
export const connectToMongoose = connectToDB;
export const connectMongo = connectToDB;

// ---------------------------
// 2. Native MongoClient Connection
// ---------------------------

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (!global._mongoClientPromise) {
  client = new MongoClient(MONGODB_URI);
  global._mongoClientPromise = client.connect();
}

clientPromise = global._mongoClientPromise;

/**
 * Used for native MongoDB queries (e.g., in route handlers)
 */
export async function connectToNativeClient() {
  const client = await clientPromise;
  console.log("✅ Native MongoClient connected");
  return client.db(DB_NAME);
}

/**
 * Used if you want to access the raw MongoClient
 */
export { clientPromise };
