import mongoose, { mongo } from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title : {
            type: String,
            required: [true,"title required"],
            trim: true,
            maxlength: [100,"maxlength is 100"]
        },
        description: {
            type: String,
            default: ''
        },
        status: {
            type: String,
            enum: {
                values: ['due','completed','in-progress'],
                message: "{VALUE} is not valid status"
            },
            default: 'due'
        },
        priority: {
            type: String,
            enum: {
                values: ['low','medium','high'],
                message: '{VALUE} is not valid priority'
            },
            default: 'medium'
        },
        dueDate: {
            type: Date
        }
    },
    {
        timestamps: true
    }
)

export const Task = mongoose.model("Task",taskSchema)