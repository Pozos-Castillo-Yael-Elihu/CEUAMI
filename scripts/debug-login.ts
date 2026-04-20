
import { PrismaClient } from '@prisma/client'
import { compare } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    const email = 'yaelelihupcastillo@gmail.com'
    const password = 'Chuletita2005'

    try {
        console.log(`Searching for user with email: ${email}`)
        const user = await prisma.user.findUnique({
            where: { email },
        })

        if (!user) {
            console.error("User NOT found!")
            return
        }

        console.log("User found:", {
            id: user.id,
            email: user.email,
            role: user.role,
            passwordHash: user.password
        })

        if (!user.password) {
            console.error("User has NO password set!")
            return
        }

        console.log(`Comparing password '${password}' with stored hash...`)
        const isValid = await compare(password, user.password)

        if (isValid) {
            console.log("SUCCESS: Password matches the hash!")
        } else {
            console.error("FAILURE: Password does NOT match the hash.")
        }

    } catch (e) {
        console.error("Error during debug:", e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
