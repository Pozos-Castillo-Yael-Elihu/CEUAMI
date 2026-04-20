'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { auth } from "@/auth"

// Define State type for form actions
export type State = {
    error?: string
    success?: boolean
}

// Actions for Service Requests (Software, Membership, etc.)
export async function createServiceRequest(prevState: State | undefined, formData: FormData): Promise<State> {
    const session = await auth()

    // Extract form data
    const type = formData.get("type") as string
    const details = formData.get("details") as string
    const guestName = formData.get("guestName") as string
    const guestEmail = formData.get("guestEmail") as string
    const guestMatricula = formData.get("guestMatricula") as string

    // Validation
    if (!type || !details) {
        return { error: "Faltan campos obligatorios." }
    }

    try {
        await prisma.serviceRequest.create({
            data: {
                type,
                details,
                // Link to user if logged in, otherwise save guest info
                requesterId: session?.user?.id || null,
                guestName: !session?.user ? guestName : null,
                guestEmail: !session?.user ? guestEmail : null,
                guestMatricula: !session?.user ? guestMatricula : null,
            }
        })

        revalidatePath("/admin/solicitudes")
        return { success: true }
    } catch (error) {
        console.error("Error creating request:", error)
        return { error: "Hubo un error al procesar tu solicitud." }
    }
}

// Actions for Advising Sessions
export async function createAdvisingRequest(prevState: State | undefined, formData: FormData): Promise<State> {
    const session = await auth()

    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const topic = formData.get("topic") as string
    const description = formData.get("description") as string

    // Basic validation
    if (!topic || !description) {
        return { error: "El tema y la descripción son obligatorios." }
    }

    // If not logged in, name and email are required
    if (!session?.user && (!name || !email)) {
        return { error: "Nombre y correo son obligatorios para invitados." }
    }

    try {
        await prisma.advisingSession.create({
            data: {
                topic,
                description,
                requestedDate: new Date(), // Using current date as request timestamp for now
                studentId: session?.user?.id || null,
                guestName: !session?.user ? name : null,
                guestEmail: !session?.user ? email : null,
                status: "PENDING"
            }
        })

        // TODO: Ideally revalidate admin advising page if it exists
        return { success: true }
    } catch (error) {
        console.error("Error creating advising request:", error)
        return { error: "Error al agendar la asesoría." }
    }
}
