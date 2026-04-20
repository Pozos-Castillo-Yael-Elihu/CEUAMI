
'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const StatusSchema = z.enum(["PENDING", "APPROVED", "REJECTED", "COMPLETED"])

export async function updateRequestStatus(id: string, status: string) {
    const validatedStatus = StatusSchema.safeParse(status)

    if (!validatedStatus.success) {
        return { message: "Estado inválido." }
    }

    try {
        await prisma.serviceRequest.update({
            where: { id },
            data: { status: validatedStatus.data },
        })
        revalidatePath("/admin/solicitudes")
        return { message: "Solicitud actualizada." }
    } catch (error) {
        return { message: "Error al actualizar la solicitud." }
    }
}
