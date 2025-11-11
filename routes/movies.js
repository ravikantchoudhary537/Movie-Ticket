import express from "express";
import Movie from "../models/movie.js";
import Show from "../models/Show.js";

import isLogin from "../middleware/auth.js";
import { getAShow, getMovies } from "../controller/movies.js";

const movieRouter = express.Router();

movieRouter.get("/",isLogin,getMovies );
movieRouter.get("/:movieId/shows", isLogin,getAShow);

export default movieRouter;