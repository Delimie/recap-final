import bcrypt from "bcrypt"
import { editUser } from "../services/auth.service"

export function getMeController(req, res) {
    const { id, username, email, role } = req.user
    res.status(200).json({ id, username, email, role })
}

export async function editMeControllers(req, res, next) {
    const { email } = req.user
    const { username, password } = req.body
    try {
        const hashPassword = await bcrypt.hash(password, 5)
        await editUser(email, username, hashPassword)
        res.status(200).json({ message: "Profile Updated" })
    } catch (error) {
        next(error)
    }
}