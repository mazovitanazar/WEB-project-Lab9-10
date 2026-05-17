import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    trainId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Train",
      required: true,
      index: true,
    },
    wagonNumber: { type: Number, required: true },
    seats: { type: [Number], required: true },
    passengerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
  },
  { timestamps: true }
);

bookingSchema.index({ trainId: 1, wagonNumber: 1 });

export const Booking = mongoose.model("Booking", bookingSchema);
