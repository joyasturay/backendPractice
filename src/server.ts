import app from "./app";
import config from "./config/env";
import { connectDB } from "./config/db";
const startServer = async () => {
  // 1. Connect to MongoDB
  await connectDB();
  
  // (Upstash Redis is REST-based and ready immediately)

  // 2. Start Express App
  app.listen(config.port, () => {
    console.log(`🚀 Server running on port ${config.port}`);
  });
};

startServer();
