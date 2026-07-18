import mongoose from "mongoose";
import { bucketSchema } from "../schemas/bucketSchema.js";
import ApiError from "../utils/api/ApiError.js";
import { Bucket } from "../models/Bucket.model.js";
import ApiResponse from "../utils/api/ApiResponse.js";

const addEntry = async(req,res,next) => {
    const {deviceId,timestamp,temperature,battery} = req.body

    const dateParsed = new Date(timestamp)
    if (!dateParsed)
        throw new ApiError(400,"invalid timestamp")

    const date = dateParsed.toISOString().split('T')[0]

    const updatedBucket = await Bucket.findOneAndUpdate(
        {
            device_id: deviceId,
            date: date,
            count: {$lt: 200}
        },
        {
            $push: {
                metrics: {timestamp: dateParsed, temperature, battery}
            },
            $inc: { count: 1 }
        },
        {
            upsert: true,
            returnDocument: 'after',
            runValidators: true
        }
    )

    return res.status(201).json(
        new ApiResponse(
            201,
            updatedBucket,
            "data ingested"
        )
    )

    
}