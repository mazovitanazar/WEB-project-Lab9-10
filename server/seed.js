import dotenv from "dotenv";
import { connectDb } from "./config/db.js";
import { Train } from "./models/Train.js";
import { trainsSeed } from "./data/trains.js";

dotenv.config();

const seed = async () => {
  await connectDb();
  await Train.deleteMany({});
  await Train.insertMany(trainsSeed);
  console.log("Seed completed");
  process.exit(0);
};

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
