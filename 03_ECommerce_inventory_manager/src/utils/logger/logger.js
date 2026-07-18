import { createLogger, transports, format} from 'winston'
import path from 'path'

const logFormat = ({level,message,timestamp,...data}) => {
    const response = {
        level,
        timestamp,
        message,
        data
    }

    return JSON.stringify(response)
}

const jsonFormat = (tokens,req,res) => {
    return JSON.stringify({
        timestamp: tokens.date(req, res, "iso"),
        method: tokens.method(req, res),
        url: tokens.url(req, res),
        status: Number(tokens.status(req, res)),
        responseTimeMs: Number(tokens["response-time"](req, res))
    })
}

const logger = createLogger({
    level: 'info',
    format: format.combine(
        format.timestamp({format: 'DD-MMM-YYYY HH:mm:ss'}),
        format.json(),
        format.printf(logFormat)
    ),
    transports: [
        new transports.File({filename: 'logs/error.log', level: 'error'}),
        new transports.File({filename: 'logs/combined.log', level: 'info'})
    ]
})

const morganStream = {
    write: (message) => {
        logger.info("HTTP request handled..",...(JSON.parse(message)))
    }
}

if (process.env.NODE_ENV != "production") {
    logger.add( new transports.Console({format: format.simple()}) )
}

export {logger,morganStream,jsonFormat}