
'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"

const GameSchema = z.object({
    title: z.string().min(1, "El título es requerido"),
    description: z.string().min(1, "La descripción es requerida"),
    version: z.string().default("1.0.0"),
    playUrl: z.string().optional(),
    thumbnailUrl: z.string().optional(),
    repoUrl: z.string().optional(),
    genre: z.string().optional(),
    authorId: z.string().min(1), // Assuming we pick an author or current user
})

// Helper to get current user ID (mocked for now or use session)
// In a real app we'd filter games by author or allow admins to edit all. 
// For now, let's assume the admin can set the author manually or it defaults to them.

export async function createGame(prevState: any, formData: FormData) {
    const validatedFields = GameSchema.safeParse({
        title: formData.get("title"),
        description: formData.get("description"),
        version: formData.get("version"),
        gameUrl: formData.get("gameUrl"),
        imageUrl: formData.get("imageUrl"),
        repoUrl: formData.get("repoUrl"),
        genre: formData.get("genre"),
        authorId: formData.get("authorId"),
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Error en los campos. Por favor revisa el formulario.",
        }
    }

    try {
        await prisma.game.create({
            data: validatedFields.data,
        })
    } catch (error) {
        console.error(error)
        return { message: "Error al crear el juego." }
    }

    revalidatePath("/admin/juegos")
    revalidatePath("/juegos")
    redirect("/admin/juegos")
}

export async function updateGame(id: string, prevState: any, formData: FormData) {
    const validatedFields = GameSchema.safeParse({
        title: formData.get("title"),
        description: formData.get("description"),
        version: formData.get("version"),
        gameUrl: formData.get("gameUrl"),
        imageUrl: formData.get("imageUrl"),
        repoUrl: formData.get("repoUrl"),
        genre: formData.get("genre"),
        authorId: formData.get("authorId"),
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Error en los campos.",
        }
    }

    try {
        await prisma.game.update({
            where: { id },
            data: validatedFields.data,
        })
    } catch (error) {
        return { message: "Error al actualizar el juego." }
    }

    revalidatePath("/admin/juegos")
    revalidatePath("/juegos")
    redirect("/admin/juegos")
}

export async function deleteGame(id: string) {
    try {
        await prisma.game.delete({ where: { id } })
        revalidatePath("/admin/juegos")
        revalidatePath("/juegos")
        return { message: "Juego eliminado" }
    } catch (error) {
        return { message: "Error al eliminar el juego" }
    }
}
