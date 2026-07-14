import mongoose from "mongoose";
import { bucketSchema } from "../schemas/bucketSchema.js";
import ApiError from "../utils/api/ApiError.js";

const addEntry = async(req,res,next) => {
    const {deviceId,timestamp,temperature,battery} = req.body

    const dateParsed = new Date(timestamp)
    if (!dateParsed)
        throw new ApiError(400,"invalid timestamp")

    const date = dateParsed.toISOString().split('T')[0]

    
}