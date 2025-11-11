import express from "express";
import Movie from "../models/movie.js";
import Show from "../models/Show.js";

const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find({});
    return res.status(200).json({ success: false, data: movies });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "something went wrong." });
  }
};

const getAShow = async (req, res) => {
  try {
    const shows = await Show.find({ movieId: req.params.movieId });
    res.json(shows);
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "something went wrong." });
  }
};

export { getMovies, getAShow};
