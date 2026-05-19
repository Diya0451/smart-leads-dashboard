import "dotenv/config";
import leadRoutes from "./routes/lead.routes";
import authRoutes from "./routes/auth.routes";
import express from "express";
import cors from "cors";

import { connectDB } from "./config/database";

const app = express();

app.use(cors());

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);

app.get("/health", (_req, res) => {
  res.json({
    status: "OK",
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();