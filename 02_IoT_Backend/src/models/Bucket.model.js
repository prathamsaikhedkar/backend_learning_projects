import mongoose, { mongo } from 'mongoose'

const metricsSchema = new mongoose.Schema(
    {
        timestamp: {
            type: Date,
            required: true
        },
        temperature : {
            type: Number,
            required: true
        },
        battery: {
            type: Number,
            min: 0,
            max: 100
        }
    }
)

const bucketSchema = new mongoose.Schema(
    {
        device_id: {
            type: Number,
            required: true
        },
        date: {
            type: String,
            required: true
        },
        count: {
            type: Number,
            required: true,
            max: 200,
            default: 0
        },
        metrics: [metricsSchema],

    },
    {
        timestamps: true
    }
)

export const Bucket = mongoose.model("Bucket",bucketSchema)