'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export type ProjectState = {
    error?: string
    success?: boolean
}

export async function createProject(prevState: ProjectState | undefined, formData: FormData): Promise<ProjectState> {
    const session = await auth()
    if (!session?.user) return { error: "No autorizado" }

    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const status = formData.get("status") as string
    const repoUrl = formData.get("repoUrl") as string
    const demoUrl = formData.get("demoUrl") as string
    // Simplified media handling for now - just saving URLs if provided or we could add media upload later
    // The schema has media relation, but for MVP we might skip complex file upload or assume URL input

    if (!title || !description) {
        return { error: "Título y descripción requeridos" }
    }

    try {
        await prisma.project.create({
            data: {
                title,
                description,
                status,
                repoUrl,
                demoUrl,
                authorId: session.user.id
            }
        })
    } catch (error) {
        console.error("Error creating project:", error)
        return { error: "Error al crear proyecto" }
    }

    revalidatePath("/admin/proyectos")
    revalidatePath("/proyectos")
    redirect("/admin/proyectos")
}

export async function deleteProject(id: string) {
    const session = await auth()
    if (!session?.user) return { error: "No autorizado" }

    try {
        await prisma.project.delete({ where: { id } })
        revalidatePath("/admin/proyectos")
        revalidatePath("/proyectos")
        return { success: true }
    } catch (error) {
        return { error: "Error al eliminar" }
    }
}
