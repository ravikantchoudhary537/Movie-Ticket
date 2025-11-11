
import express from "express";
import isLogin from "../middleware/auth.js";
import { createBooking, getMyBookings } from "../controller/booking.js";

const  bookingRoutes= express.Router();

bookingRoutes.post("/", isLogin, createBooking);
bookingRoutes.get("/my", isLogin, getMyBookings);


export default bookingRoutes;
0   