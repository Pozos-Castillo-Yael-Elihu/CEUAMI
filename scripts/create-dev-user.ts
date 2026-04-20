
import { PrismaClient, Role } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    const email = 'yaelelihupcastillo@gmail.com'
    const password = await hash('ceuami2026', 12) // Default password

    try {
        const user = await prisma.user.upsert({
            where: { email },
            update: {
                role: Role.DEVELOPER,
                name: 'Yael Elihu Pozos Castillo'
            },
            create: {
                email,
                name: 'Yael Elihu Pozos Castillo',
                role: Role.DEVELOPER,
                password,
                bio: 'Desarrollador Principal',
                studentId: '2203000000', // Placeholder
                major: 'Computación'
            },
        })
        console.log("Successfully created/updated user:", user)
    } catch (e) {
        console.error("Error creating user:", e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
