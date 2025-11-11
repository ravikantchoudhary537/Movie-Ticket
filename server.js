import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./config/connecDB.js";
import userRouter from "./routes/user.js";
import movieRouter from "./routes/movies.js";
import bookingRoutes from "./routes/booking.js";

dotenv.config();


const app=express();


connectDB();
app.use(cors());
app.use(express.json());


app.use('/auth',userRouter);
app.use('/movies',movieRouter);
app.use("/bookings", bookingRoutes);

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on the PORT ${process.env.PORT}`)
})
