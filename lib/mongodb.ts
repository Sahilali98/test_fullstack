import mongoose, { Mongoose } from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

// Use global to persist the connection across hot reloads in dev
const cached: MongooseCache =
  (global as unknown as { mongoose?: MongooseCache }).mongoose ?? {
    conn: null,
    promise: null,
  };

export async function connectDB(): Promise<Mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then((mongooseInstance) => mongooseInstance);
  }

  cached.conn = await cached.promise;

  (global as unknown as { mongoose: MongooseCache }).mongoose = cached;

  return cached.conn;
}
