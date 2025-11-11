import mongoose from "mongoose";

const showSchema = new mongoose.Schema({
  movieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Movie",
    required: true,
  },
  date: String,
  time: String,
  totalSeats: Number,
  availableSeats: Number,
});

export default mongoose.model("Show", showSchema);
