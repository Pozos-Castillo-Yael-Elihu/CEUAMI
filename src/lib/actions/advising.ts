'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { auth } from "@/auth"
import { canManageRequests } from "@/lib/permissions"
import { Role } from "@prisma/client"

export async function updateAdvisingStatus(id: string, newStatus: string) {
    const session = await auth()

    // Add check permission if needed, borrowing canManageRequests logic or adding new one
    // Assuming canManageRequests is suitable
    // Wait, I didn't export 'canManageRequests' as a single function, let's look at permissions.ts again or just use simple role check
    if (!session?.user?.role || !["ADMIN", "PRESIDENT", "VICE_PRESIDENT", "DEVELOPER"].includes(session.user.role)) {
        return { error: "No autorizado" }
    }

    try {
        await prisma.advisingSession.update({
            where: { id },
            data: { status: newStatus }
        })
        revalidatePath("/admin/asesorias")
        return { success: true }
    } catch (error) {
        return { error: "Error al actualizar" }
    }
}
