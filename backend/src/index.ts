/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import progressRoutes from "./routes/progressRoutes.js"; // FIXED: Imported authorization routing module
import aiRoutes from "./routes/aiRoutes.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware Mappings
app.use(cors());
app.use(express.json()); // Built-in body parser for JSON assets
app.use("/api/ai", aiRoutes);
// Active API Endpoints Registration
app.use("/api/auth", authRoutes); // FIXED: Registered auth controller network gateway
app.use("/api/progress", progressRoutes); // FIXED: Registered progress controller network gateway
// MongoDB Connection Gateway
const dbUri = process.env.MONGODB_URI || "mongodb://localhost:27017/bytepath";
mongoose
  .connect(dbUri)
  .then(() => console.log("⚙️ MongoDB Cluster safely connected to BytePath core."))
  .catch((err) => console.error("❌ Database connectivity fatal error:", err));

// Basic Base Route Validation
app.get("/", (req, res) => {
  res.json({ message: "BytePath Full-Stack API is active and operational." });
});

// Start Microservice Core
app.listen(PORT, () => {
  console.log(`🚀 Security server running fluidly on network node: http://localhost:${PORT}`);
});