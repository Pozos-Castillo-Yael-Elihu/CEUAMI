
'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"

const PostSchema = z.object({
    title: z.string().min(1, "El título es requerido"),
    content: z.string().min(1, "El contenido es requerido"),
    excerpt: z.string().optional(),
    coverImage: z.string().optional(),
    category: z.string().default("GENERAL"),
    published: z.coerce.boolean(),
    authorId: z.string().min(1),
})

export async function createPost(prevState: any, formData: FormData) {
    // Generate a rudimentary slug from title
    const title = formData.get("title") as string
    const slug = title
        ?.toLowerCase()
        .replace(/ /g, "-")
        .replace(/[^\w-]+/g, "") + "-" + Date.now()

    const validatedFields = PostSchema.safeParse({
        title: formData.get("title"),
        content: formData.get("content"),
        excerpt: formData.get("excerpt"),
        coverImage: formData.get("coverImage"),
        category: formData.get("category"),
        published: formData.get("published") === "on",
        authorId: formData.get("authorId"),
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Error en los campos.",
        }
    }

    try {
        await prisma.post.create({
            data: {
                ...validatedFields.data,
                slug,
            },
        })
    } catch (error) {
        return { message: "Error al crear la publicación." }
    }

    revalidatePath("/admin/blog")
    revalidatePath("/blog")
    redirect("/admin/blog")
}

export async function updatePost(id: string, prevState: any, formData: FormData) {
    const validatedFields = PostSchema.safeParse({
        title: formData.get("title"),
        content: formData.get("content"),
        excerpt: formData.get("excerpt"),
        coverImage: formData.get("coverImage"),
        category: formData.get("category"),
        published: formData.get("published") === "on",
        authorId: formData.get("authorId"),
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Error en los campos.",
        }
    }

    try {
        await prisma.post.update({
            where: { id },
            data: validatedFields.data,
        })
    } catch (error) {
        return { message: "Error al actualizar la publicación." }
    }

    revalidatePath("/admin/blog")
    revalidatePath("/blog")
    redirect("/admin/blog")
}

export async function deletePost(id: string) {
    try {
        await prisma.post.delete({ where: { id } })
        revalidatePath("/admin/blog")
        revalidatePath("/blog")
        return { message: "Publicación eliminada" }
    } catch (error) {
        return { message: "Error al eliminar la publicación" }
    }
}
