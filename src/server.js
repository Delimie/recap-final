import express from "express"
import "dotenv/config"
import authRouter from "./routes/auth.routes.js"
import usersRouter from "./routes/users.routes.js"
import dessertRouter from "./routes/dessert.routes.js"
import errHandler from "./middlewares/errHandler.js"

const app = express()
const PORT = process.env.PORT

app.use(express.json())

app.use("/auth", authRouter)
app.use("/users", usersRouter)
app.use("/desserts", dessertRouter)
app.use("/reviews", (req, res) => {
    res.send("หิวข้าวแล้ว")
})

//เพิ่ม Error Handler
app.use(errHandler)

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
})