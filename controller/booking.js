import Booking from "../models/Booking.js";
import Show from "../models/Show.js";

export const createBooking = async (req, res) => {
  try {
    const { showId, seats } = req.body;
    const show = await Show.findById(showId);
    if (!show) return res.status(404).json({ message: "Show not found" });

    if (show.availableSeats < seats)
      return res.status(400).json({ message: "Not enough seats available" });

    show.availableSeats -= seats;
    await show.save();

    const booking = await Booking.create({
      userId: req.user.id,
      showId,
      seats,
    });

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id }).populate("showId");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
