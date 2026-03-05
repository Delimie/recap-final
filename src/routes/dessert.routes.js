import express from 'express'
import authCheck from '../middlewares/authen.middleware.js'
import { deleteDesertsController, getDessertsController, postDessertsController } from '../controllers/dessert.controllers.js'

const dessertRouter = express.Router()

dessertRouter.get("/", authCheck , getDessertsController)
dessertRouter.post("/", authCheck, postDessertsController)
dessertRouter.delete("/:id", authCheck, deleteDesertsController)

export default dessertRouter