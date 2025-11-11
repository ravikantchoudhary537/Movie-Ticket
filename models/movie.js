import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
    name:String,
    description:String,
    language:String,
    genre:String,
});


export default mongoose.model("Movie" , movieSchema);