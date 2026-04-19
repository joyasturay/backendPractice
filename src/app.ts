import express from "express";
import { errorHandler } from "./middleware/error.middleware";
import authRoutes from './routes/auth.route';
const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);
app.get("/health", (req, res) => {
  return res.json({
    status: "ok",
  });
});
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route not found",
  });
});
app.use(errorHandler);
export default app;
