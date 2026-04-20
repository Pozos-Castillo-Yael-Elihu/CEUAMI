
import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    const email = 'yaelelihupcastillo@gmail.com'
    const newPassword = 'Chuletita2005'
    const hashedPassword = await hash(newPassword, 12)

    try {
        const user = await prisma.user.update({
            where: { email },
            data: {
                password: hashedPassword,
            },
        })
        console.log(`Successfully updated password for user: ${user.email}`)
    } catch (e) {
        console.error("Error updating user password:", e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
