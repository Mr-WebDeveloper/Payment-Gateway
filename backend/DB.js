import mongoose, { Mongoose } from "mongoose";
import { Key } from "./config.js";

export const connectDatabase = async () => {
    try {
        await mongoose.connect(Key.DB_URL);
        console.log("DB Connected Successfully");
    } catch (error) {
        console.log("Error while DB connection", error);
    }
}