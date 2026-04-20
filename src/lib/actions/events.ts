
'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"

const EventSchema = z.object({
    title: z.string().min(1, "El título es requerido"),
    description: z.string().min(1, "La descripción es requerida"),
    date: z.string().transform((str) => new Date(str)),
    location: z.string().optional(),
    type: z.enum(["WORKSHOP", "TALK", "MEETUP", "HACKATHON", "OTHER"]),
    capacity: z.coerce.number().optional(),
    imageUrl: z.string().optional(),
    isVirtual: z.coerce.boolean(),
})

export type EventState = {
    errors?: {
        title?: string[]
        description?: string[]
        date?: string[]
        type?: string[]
        location?: string[]
        capacity?: string[]
        imageUrl?: string[]
        isVirtual?: string[]
    }
    message?: string
}

export async function createEvent(prevState: EventState | undefined, formData: FormData): Promise<EventState> {
    const validatedFields = EventSchema.safeParse({
        title: formData.get("title"),
        description: formData.get("description"),
        date: formData.get("date"),
        location: formData.get("location"),
        type: formData.get("type"),
        capacity: formData.get("capacity"),
        imageUrl: formData.get("imageUrl"),
        isVirtual: formData.get("isVirtual") === "on",
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Error en los campos. Por favor revisa el formulario.",
        }
    }

    try {
        await prisma.event.create({
            data: validatedFields.data,
        })
    } catch (error) {
        return { message: "Error al crear el evento en la base de datos." }
    }

    revalidatePath("/admin/eventos")
    revalidatePath("/eventos")
    revalidatePath("/talleres")
    redirect("/admin/eventos")
}

export async function updateEvent(id: string, prevState: EventState | undefined, formData: FormData): Promise<EventState> {
    const validatedFields = EventSchema.safeParse({
        title: formData.get("title"),
        description: formData.get("description"),
        date: formData.get("date"),
        location: formData.get("location"),
        type: formData.get("type"),
        capacity: formData.get("capacity"),
        imageUrl: formData.get("imageUrl"),
        isVirtual: formData.get("isVirtual") === "on",
    })

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Error en los campos. Por favor revisa el formulario.",
        }
    }

    try {
        await prisma.event.update({
            where: { id },
            data: validatedFields.data,
        })
    } catch (error) {
        return { message: "Error al actualizar el evento." }
    }

    revalidatePath("/admin/eventos")
    revalidatePath("/eventos")
    revalidatePath("/talleres")
    redirect("/admin/eventos")
}

export async function deleteEvent(id: string) {
    try {
        await prisma.event.delete({ where: { id } })
        revalidatePath("/admin/eventos")
        revalidatePath("/eventos") // Revalidate public pages too
        revalidatePath("/talleres")
        return { message: "Evento eliminado" }
    } catch (error) {
        return { message: "Error al eliminar el evento" }
    }
}
