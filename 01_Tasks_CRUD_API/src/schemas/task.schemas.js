import * as z from "zod"

const taskSchema = z.object({
    title: z.string(),
    description: z.string().optional(),
    status: z.enum(['due','completed','in-progress']).optional(),
    priority: z.enum(['low','medium','high']).optional(),
    dueDate: z.iso.datetime().optional()
})

const updateTaskSchema = taskSchema.partial()

export {taskSchema, updateTaskSchema}