import mongoose from "mongoose";

const wagonSchema = new mongoose.Schema(
  {
    number: { type: Number, required: true },
    seatsCount: { type: Number, required: true, default: 36 },
  },
  { _id: false }
);

const trainSchema = new mongoose.Schema(
  {
    trainNumber: { type: String, required: true, unique: true, trim: true },
    fromCity: { type: String, required: true, trim: true },
    toCity: { type: String, required: true, trim: true },
    departureAt: { type: Date, required: true },
    durationMinutes: { type: Number, required: true },
    wagons: { type: [wagonSchema], required: true, default: [] },
  },
  { timestamps: true }
);

export const Train = mongoose.model("Train", trainSchema);
