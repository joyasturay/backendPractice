import mongoose from "mongoose";
import config from "./env";

export const connectDB = async () => {
  try {
    await mongoose.connect(config.mongoUri!);
    console.log("✅ MongoDB Connected Successfully");
  } catch (err) {
    console.error("❌ MongoDB Connection Failed:", err);
    process.exit(1);
  }
};
