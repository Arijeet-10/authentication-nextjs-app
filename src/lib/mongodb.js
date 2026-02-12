import mongoose from "mongoose";
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);   

export const dbConnect = async () => {
  try {
    if (mongoose.connection.readyState >= 1) return;
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("Connection error:", error);
  }
};