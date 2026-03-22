import express from "express";
import cors from "cors";
import { connectionToDb } from "./config/database.js";
import authRoute from "./routes/authRoute.js";
const app = express();

connectionToDb();

app.use(express.json());
app.use(cors());

// Health Check
app.get("/api/check", (req, res) => {
  res.json({
    success: true,
    message: "SERVER : API IS WORKING FINE.",
  });
  console.log(`SERVER : API IS WORKING ...`);
});

app.use("/api/auth", authRoute);

export default app;
