import mongoose from "mongoose";

const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database is connected");
    }
    catch{
        console.log("Error in connecting database");
        process.exit(1);
    }
}

export default connectDB;