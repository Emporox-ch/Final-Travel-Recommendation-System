import mongoose from "mongoose";

const preferenceSchema = new mongoose.Schema({
    userId : {
            type: mongoose.Types.ObjectId,
            ref: "User",
          },
    city : String,
    minPrice : Number,
    maxPrice : Number,
    maxGroupSize : Number,
    featuredOnly : Boolean
})

export default (mongoose.model("Preference",preferenceSchema));