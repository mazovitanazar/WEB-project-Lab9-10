import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { connectDb } from "./config/db.js";
import { seedIfEmpty } from "./utils/seedIfEmpty.js";
import trainsRouter from "./routes/trains.routes.js";
import bookingsRouter from "./routes/bookings.routes.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 5001;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.resolve(__dirname, "../client/dist");

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/trains", trainsRouter);
app.use("/api/bookings", bookingsRouter);

app.use(express.static(clientDistPath));

// Express 5 не підтримує app.get('*') — fallback для SPA через middleware
app.use((req, res, next) => {
  if (req.method !== "GET" || req.path.startsWith("/api")) {
    return next();
  }
  res.sendFile(path.join(clientDistPath, "index.html"), (err) => {
    if (err) next();
  });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

const startServer = async () => {
  await connectDb();
  await seedIfEmpty();

  const server = app.listen(port, "127.0.0.1", () => {
    console.log(`Server running on http://127.0.0.1:${port}`);
  });

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.error(
        `Порт ${port} зайнятий. На macOS порт 5000 часто займає AirPlay — у .env вкажіть PORT=5001`
      );
    } else {
      console.error("Server error:", error);
    }
    process.exit(1);
  });
};

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
