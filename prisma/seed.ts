
import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    const password = await hash('admin123', 12)

    // 1. Create Admin User
    const admin = await prisma.user.upsert({
        where: { email: 'admin@ceuami.com' },
        update: {},
        create: {
            email: 'admin@ceuami.com',
            name: 'Admin CEUAMI',
            role: 'ADMIN',
            password,
            bio: 'Administrador del sistema',
            studentId: '0000000000',
            major: 'Computación'
        },
    })
    console.log({ admin })

    // 2. Create Sample Events
    const event1 = await prisma.event.create({
        data: {
            title: 'Taller de Introducción a Python',
            description: 'Aprende las bases de este lenguaje popular para ciencia de datos.',
            date: new Date('2026-10-25T14:00:00Z'),
            location: 'Sala de Cómputo 1',
            type: 'WORKSHOP',
            capacity: 30,
        },
    })

    // 3. Create Sample Game
    const game1 = await prisma.game.create({
        data: {
            title: 'Asteroids Remake',
            description: 'Un clásico recreado por los alumnos de primer ingreso.',
            authorId: admin.id,
            genre: 'Arcade',
            version: '1.0',
        },
    })

    // 4. Create Sample Post
    const post1 = await prisma.post.create({
        data: {
            title: 'Bienvenidos al nuevo sitio web',
            slug: 'bienvenidos-sitio-web',
            content: 'Estamos muy felices de lanzar nuestra nueva plataforma integral...',
            excerpt: 'Lanzamiento oficial de la plataforma CEUAMI.',
            published: true,
            authorId: admin.id,
            category: 'Noticias'
        }
    })

    console.log('Database seeded successfully!')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
