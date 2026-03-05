import express from "express"
import { editMeControllers, getMeController } from "../controllers/users.controllers.js"
import authCheck from "../middlewares/authen.middleware.js"

const usersRouter = express.Router()

usersRouter.get("/me", authCheck, getMeController)
usersRouter.put("/me", authCheck, editMeControllers)

export default usersRouter