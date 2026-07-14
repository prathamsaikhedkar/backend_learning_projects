import { Task } from "../models/task.model.js";
import ApiError from "../utils/errorHandling/ApiError.js";
import {taskSchema, updateTaskSchema} from "../schemas/task.schemas.js";
import ApiResponse from "../utils/errorHandling/ApiResponse.js";
import mongoose, { mongo } from "mongoose";
import * as z from 'zod'
import {logger} from "../utils/logger/logger.js";

const createNewTask = async(req,res,next) => {

    const result = await taskSchema.safeParseAsync(req.body)
    if (!result.success) {
        logger.error('incorrect schema recieved for Task',req.body)
        throw new ApiError(400,result.error.issues,true)
    }

    const {title,description,status,priority,dueDate} = result.data

    if (!title)
        throw new ApiError(400,"title is required")

    const newTask = await Task.create({
        title,
        description: description,
        status: status,
        priority,
        dueDate

    })

    return res.status(201).json(
        new ApiResponse(
            201,
            newTask,
            "task created successfully"
        )
    )
}

const getAllTasks = async(req,res,next) => {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 15
    const sortBy = req.query.sortBy ?? ""

    console.log(sortBy);

    if (sortBy && !Object.hasOwn(z.toJSONSchema(taskSchema).properties,sortBy))
        throw new ApiError(404,`given property ${sortBy} does not exist`)

    const skipped = (page-1)*limit

    const [tasks,taskCount] = await Promise.all([
        Task.find()
        .sort(sortBy ? `${sortBy} -createdAt` : '-createdAt')
        .skip(skipped)
        .limit(limit)
        .lean(),
        Task.countDocuments()
    ])

    const totalPages = Math.ceil(taskCount / limit)
    // console.log(tasks);

    if (page>totalPages)
        throw new ApiError(404,`requested page ${page} is outside the bound of ${totalPages} pages`)

    logger.info('all tasks fetched and returned',tasks)

    return res.status(200).json(
        new ApiResponse(
            200,
            {
                data: tasks,
                pagination: {
                    totalTasks: taskCount,
                    totalPages,
                    currentPage: page
                }
            },
            "here's all your tasks"
        )
    )
}

const getOneTask = async (req,res,next) => {
    const id = req.params.id

    const task = await Task.findById(id)

    if (!task)
        throw new ApiError(404,"task not found")

    return res.status(200).json(
        new ApiResponse(
            200,
            task,
            "here's your task"
        )
    )
}

const editTask = async (req,res,next) => {
    const id = req.params.id
    const newFields = req.body
    
    if (!mongoose.Types.ObjectId.isValid(id))
        throw new ApiError(400,"object id is not valid")

    const result = await updateTaskSchema.safeParseAsync(newFields)
    if (!result.success)
        throw new ApiError(400,result.error.issues,true)
    
    const updatedTask = await Task.findByIdAndUpdate(id,
        {
            $set: result.data
        },
        {
            returnDocument: 'after'
        }
    )

    if (!updatedTask)
        throw new ApiError(404,'could not find the task with the given id')

    return res.status(200).json(
        new ApiResponse(
            200,
            updatedTask,
            "task updated"
        )
    )  


}

const deleteTask = async(req,res,next) => {
    const id = req.params.id

    if (!mongoose.Types.ObjectId.isValid(id))
        throw new ApiError(400,"invalid id")

    const deletedTask = await Task.findByIdAndDelete(id)

    if (!deletedTask)
        throw new ApiError(404,'task not found with the given id')

    return res.status(200).json(
        new ApiResponse(
            200,
            deletedTask,
            "task deleted"
        )
    )

}


export {
    createNewTask,
    getAllTasks,
    getOneTask,
    editTask,
    deleteTask
}