import express from "express";
import cors from 'cors'
import helmet from 'helmet'
import { rateLimit } from "express-rate-limit";
import ApiError from "./src/utils/api/ApiError";

const app = express()

app.use(express.json())
app.use(express.urlencoded())
app.use(cors({
    origin: ['http:localhost:8000','*']
}))
app.use(helmet())
const limiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 50,
    handler: (req,res,next) => {
        return next(new ApiError(429,"too many requests incoming"))
    }
})
app.use(limiter)
app.use(express.static('public'))

import telemetryRouter from './src/routes/telementry.route.js'
app.use('/api/telemetry',telemetryRouter)


import analyticsRouter from './src/routes/analytics.route.js'
app.use('/api/analytics',analyticsRouter)






app.use((err,req,res,next) => {
    console.log(err.message);
    return res.send(err.status||500).json({...err, message:err.message || "something went wrong."})
})


export default app