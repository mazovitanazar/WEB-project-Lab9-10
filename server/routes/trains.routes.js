import { Router } from "express";
import { Train } from "../models/Train.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const { query = "" } = req.query;
    const search = String(query).trim();

    const filter = search
      ? {
          $or: [
            { trainNumber: { $regex: search, $options: "i" } },
            { fromCity: { $regex: search, $options: "i" } },
            { toCity: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    const trains = await Train.find(filter).sort({ departureAt: 1 });
    res.json(trains);
  } catch (error) {
    next(error);
  }
});

router.get("/:trainId", async (req, res, next) => {
  try {
    const train = await Train.findById(req.params.trainId);
    if (!train) {
      return res.status(404).json({ message: "Train not found" });
    }

    res.json(train);
  } catch (error) {
    next(error);
  }
});

export default router;
