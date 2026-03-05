import createError from 'http-errors'
import { createUser, findUserByEmail } from '../services/auth.service.js'
import bcrypt from "bcrypt"

export async function registerController(req, res) {
    const { username, email, role, password } = req.body
    try {
        const user = await findUserByEmail(email)
        if (user) {
            throw createError(400, "Email already exist")
        }
        const hashPassword = await bcrypt.hash(password, 5)
        const newUser = await createUser(username,email,hashPassword,role)


    } catch (error) {

    }
}