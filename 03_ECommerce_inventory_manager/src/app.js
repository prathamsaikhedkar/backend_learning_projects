import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'

const app = express()

app.use(express.json())

app.use(cors())

app.use(helmet())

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



export default app