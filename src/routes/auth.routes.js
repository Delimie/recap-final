import express from "express"

const authRouter = express.Router()

authRouter.post("/register", (req, res) => {
    res.send("มาลงทะเบียนกินข้าวแล้ว")
})
authRouter.post("/login", (req, res) => {
    res.send("หิวข้าวแล้ว แบบล็อคอิน")
})

export default authRouter