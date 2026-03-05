import { prisma } from "../config/prismaClient.js"

export const findUserByEmail = async (email) => {
    const user = await prisma.user.findFirst({
        where: { email: email }
    })
    return user
}

export const createUser = async (username, email, hashPassword, role) => {
    const newUser = await prisma.user.create({
        data: {
            username,
            email,
            password: hashPassword, role
        }
    })
    return newUser
}