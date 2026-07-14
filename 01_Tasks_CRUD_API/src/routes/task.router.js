import express from 'express'
import { Task } from '../models/task.model.js'
import { createNewTask, deleteTask, editTask, getAllTasks, getOneTask } from '../controllers/task.controller.js'

const tasksRouter = express.Router()

tasksRouter.route('/')
.post(
    createNewTask
)
.get(
    getAllTasks
)


tasksRouter.route('/:id')
.get(
    getOneTask
)
.delete(
    deleteTask
)
.patch(
    editTask
)

export default tasksRouter