import { Router } from "express";
import { Booking } from "../models/Booking.js";
import { Train } from "../models/Train.js";
import { validateBookingBody } from "../middleware/validateBooking.js";

const router = Router();

router.get("/", async (req, res) => {
  const { trainId } = req.query;
  const filter = trainId ? { trainId } : {};
  const bookings = await Booking.find(filter)
    .populate("trainId", "trainNumber fromCity toCity departureAt")
    .sort({ createdAt: -1 });
  res.json(bookings);
});

router.get("/occupied", async (req, res) => {
  const { trainId, wagonNumber } = req.query;

  if (!trainId || !wagonNumber) {
    return res
      .status(400)
      .json({ message: "trainId and wagonNumber query params are required" });
  }

  const bookings = await Booking.find({
    trainId,
    wagonNumber: Number(wagonNumber),
  });

  const occupiedSeats = [...new Set(bookings.flatMap((item) => item.seats))].sort(
    (a, b) => a - b
  );

  res.json({ occupiedSeats });
});

router.post("/", validateBookingBody, async (req, res) => {
  const { trainId, wagonNumber, seats, passengerName, phone, email } = req.body;

  if (!trainId || !wagonNumber || !Array.isArray(seats) || seats.length === 0) {
    return res.status(400).json({ message: "Required booking data is missing" });
  }

  const train = await Train.findById(trainId);
  if (!train) {
    return res.status(404).json({ message: "Train not found" });
  }

  const wagon = train.wagons.find((item) => item.number === Number(wagonNumber));
  if (!wagon) {
    return res.status(400).json({ message: "Wagon does not exist" });
  }

  const invalidSeats = seats.filter(
    (seat) => seat < 1 || seat > Number(wagon.seatsCount)
  );
  if (invalidSeats.length > 0) {
    return res.status(400).json({ message: "Invalid seat numbers in request" });
  }

  const alreadyBooked = await Booking.find({
    trainId,
    wagonNumber: Number(wagonNumber),
    seats: { $in: seats },
  });

  if (alreadyBooked.length > 0) {
    const conflictSeats = [
      ...new Set(alreadyBooked.flatMap((booking) => booking.seats).filter((seat) => seats.includes(seat))),
    ].sort((a, b) => a - b);
    return res.status(409).json({
      message: `Seats already booked: ${conflictSeats.join(", ")}`,
      conflictSeats,
    });
  }

  const booking = await Booking.create({
    trainId,
    wagonNumber: Number(wagonNumber),
    seats: [...new Set(seats)].sort((a, b) => a - b),
    passengerName,
    phone,
    email,
  });

  res.status(201).json(booking);
});

export default router;
