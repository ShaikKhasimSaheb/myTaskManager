import express from "express";
import authMiddleware from "../middleware/auth.js";

import {createTask,deleteTask,getTaskById,getTasks,updateTask} from "../controllers/taskcontroller.js";

const taskRouter = express.Router();

taskRouter.route("/gp")
        .get(getTasks)
        .post(createTask);

taskRouter.route("/:id/gp")
        .get(getTaskById)
        .delete(deleteTask);

        taskRouter.route("/:id")
        .put(updateTask)

export default taskRouter;


