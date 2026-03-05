import express from "express"
import "dotenv/config"
import authRouter from "./routes/auth.routes.js"

const app = express()
const PORT = process.env.PORT

app.use(express.json())

app.use("/auth", authRouter)
app.use("/users", (req, res) => {
    res.send("หิวข้าวแล้ว")
})
app.use("/desserts", (req, res) => {
    res.send("หิวข้าวแล้ว")
})
app.use("/reviews", (req, res) => {
    res.send("หิวข้าวแล้ว")
})

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
})