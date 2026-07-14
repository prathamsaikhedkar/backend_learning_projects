import * as z from 'zod'

const metricSchema = z.object({
    timestamp: z.date(),
    temperature: z.number(),
    battery: z.number().min(0).max(100)
})

const bucketSchema = z.object({
    deviceId: z.int(),
    date: z.date(),
    count: z.int(),
    metrics: z.array(metricSchema)
})

export {bucketSchema}