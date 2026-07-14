import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import morgan from 'morgan'
// import { jsonFormat, morganStream } from './utils/logger/logger.js'

const app = express()

app.use(express.json())

app.use(cors())

app.use(helmet())

app.use(morgan(jsonFormat, { stream: morganStream }))

const limiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 50,
    handler: (req,res,next) => {
        return next(new ApiError(429,"please do not spam requests"))
    }
})

app.use(limiter)

app.use(express.urlencoded())



app.use(express.static('public'))

import tasksRouter from './routes/task.router.js'
import ApiError from './utils/errorHandling/ApiError.js'
import { jsonFormat, morganStream } from './utils/logger/logger.js'

app.use('/api/tasks',tasksRouter)




app.use((err,req,res,next) => {
    // console.log(err.message);
    res.status(err.status ?? 500).json({...err,message:err.message ?? "Something unexpected happened."})
})

export default app