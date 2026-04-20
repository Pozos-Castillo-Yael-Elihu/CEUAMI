'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { auth } from "@/auth"

// Event Actions
export async function createEvent(formData: FormData) {
    const session = await auth()
    if (!session?.user || session.user.role !== 'ADMIN') {
        throw new Error("Unauthorized")
    }

    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const dateStr = formData.get("date") as string
    const timeStr = formData.get("time") as string
    const type = formData.get("type") as any
    const imageUrl = formData.get("imageUrl") as string

    // Combine date and time
    const date = new Date(`${dateStr}T${timeStr}:00`)

    await prisma.event.create({
        data: {
            title,
            description,
            date,
            type,
            imageUrl: imageUrl || null,
        }
    })

    revalidatePath("/admin/eventos")
    revalidatePath("/eventos")
    revalidatePath("/talleres")
    redirect("/admin/eventos")
}

export async function deleteEvent(id: string) {
    const session = await auth()
    if (!session?.user || session.user.role !== 'ADMIN') throw new Error("Unauthorized")

    await prisma.event.delete({ where: { id } })
    revalidatePath("/admin/eventos")
}

// Game Actions
export async function createGame(formData: FormData) {
    const session = await auth()
    if (!session?.user || session.user.role !== 'ADMIN') throw new Error("Unauthorized")

    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const genre = formData.get("genre") as string
    const version = formData.get("version") as string
    const playUrl = formData.get("playUrl") as string
    const thumbnailUrl = formData.get("thumbnailUrl") as string

    await prisma.game.create({
        data: {
            title,
            description,
            genre,
            version,
            playUrl,
            thumbnailUrl,
            authorId: session.user.id!,
        }
    })

    revalidatePath("/admin/juegos")
    revalidatePath("/juegos")
    redirect("/admin/juegos")
}

export async function deleteGame(id: string) {
    const session = await auth()
    if (!session?.user || session.user.role !== 'ADMIN') throw new Error("Unauthorized")

    await prisma.game.delete({ where: { id } })
    revalidatePath("/admin/juegos")
}

// Post Actions (Blog)
export async function createPost(formData: FormData) {
    const session = await auth()
    if (!session?.user || session.user.role !== 'ADMIN') throw new Error("Unauthorized")

    const title = formData.get("title") as string
    const content = formData.get("content") as string
    const excerpt = formData.get("excerpt") as string
    const category = formData.get("category") as string
    const published = formData.get("published") === "on"
    const publishedAtStr = formData.get("publishedAt") as string

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + Date.now()

    await prisma.post.create({
        data: {
            title,
            slug,
            content,
            excerpt,
            category,
            published,
            publishedAt: publishedAtStr ? new Date(publishedAtStr) : (published ? new Date() : null),
            authorId: session.user.id!,
        }
    })

    revalidatePath("/admin/blog")
    revalidatePath("/blog")
    redirect("/admin/blog")
}

export async function deletePost(id: string) {
    const session = await auth()
    if (!session?.user || session.user.role !== 'ADMIN') throw new Error("Unauthorized")

    revalidatePath("/admin/blog")
}

// Update Actions

export async function updateEvent(id: string, formData: FormData) {
    const session = await auth()
    if (!session?.user || session.user.role !== 'ADMIN') throw new Error("Unauthorized")

    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const dateStr = formData.get("date") as string
    // const timeStr = formData.get("time") as string // Assuming date input includes time
    const type = formData.get("type") as any
    const imageUrl = formData.get("imageUrl") as string
    const isVirtual = formData.get("isVirtual") === "on"
    const location = formData.get("location") as string
    const capacity = formData.get("capacity") ? parseInt(formData.get("capacity") as string) : null

    // dateStr from datetime-local is ISO format
    const date = new Date(dateStr)

    await prisma.event.update({
        where: { id },
        data: {
            title,
            description,
            date,
            type,
            imageUrl: imageUrl || null,
            isVirtual,
            location,
            capacity
        }
    })

    revalidatePath("/admin/eventos")
    revalidatePath("/eventos")
    redirect("/admin/eventos")
}

export async function updateGame(id: string, formData: FormData) {
    const session = await auth()
    if (!session?.user || session.user.role !== 'ADMIN') throw new Error("Unauthorized")

    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const genre = formData.get("genre") as string
    const version = formData.get("version") as string
    const playUrl = formData.get("playUrl") as string
    const thumbnailUrl = formData.get("thumbnailUrl") as string

    await prisma.game.update({
        where: { id },
        data: {
            title,
            description,
            genre,
            version,
            playUrl,
            thumbnailUrl,
        }
    })

    revalidatePath("/admin/juegos")
    revalidatePath("/juegos")
    redirect("/admin/juegos")
}

export async function updatePost(id: string, formData: FormData) {
    const session = await auth()
    if (!session?.user || session.user.role !== 'ADMIN') throw new Error("Unauthorized")

    const title = formData.get("title") as string
    const content = formData.get("content") as string
    const excerpt = formData.get("excerpt") as string
    const category = formData.get("category") as string
    const published = formData.get("published") === "on"
    const publishedAtStr = formData.get("publishedAt") as string

    await prisma.post.update({
        where: { id },
        data: {
            title,
            content,
            excerpt,
            category,
            published,
            publishedAt: publishedAtStr ? new Date(publishedAtStr) : (published ? new Date() : null),
        }
    })

    revalidatePath("/admin/blog")
    revalidatePath("/blog")
    redirect("/admin/blog")
}

