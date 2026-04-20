'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { auth } from "@/auth"
import { Role } from "@prisma/client"
import { canManageUsers } from "@/lib/permissions"

export type UserState = {
    error?: string
    success?: boolean
}

export async function updateUserRole(userId: string, newRole: Role): Promise<UserState> {
    const session = await auth()

    if (!session?.user || !canManageUsers(session.user.role as Role)) {
        return { error: "No tienes permisos para realizar esta acción." }
    }

    try {
        await prisma.user.update({
            where: { id: userId },
            data: { role: newRole }
        })

        revalidatePath("/admin/miembros")
        return { success: true }
    } catch (error) {
        console.error("Error updating user role:", error)
        return { error: "Error al actualizar el rol del usuario." }
    }
}
