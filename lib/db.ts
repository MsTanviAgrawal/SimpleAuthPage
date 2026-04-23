import mongoose from "mongoose";

let isConnected = false;

export const connectDB = async () => {
const MONGO_URI = process.env.MONGO_URI;

  if (!MONGO_URI) {
    throw new Error("MONGO_URI is not defined in .env.local");
  }

  if (isConnected) return;

  try {
    const db = await mongoose.connect(MONGO_URI);

    isConnected = db.connections[0].readyState === 1;

    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
};

