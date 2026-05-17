import { Train } from "../models/Train.js";
import { trainsSeed } from "../data/trains.js";

export const seedIfEmpty = async () => {
  const count = await Train.countDocuments();
  if (count === 0) {
    await Train.insertMany(trainsSeed);
    console.log("Database seeded with demo trains");
  }
};
