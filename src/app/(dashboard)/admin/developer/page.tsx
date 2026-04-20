
import { SystemInfo } from "@/components/admin/developer/system-info"
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { canAccessDevTools } from "@/lib/permissions"
import { Role } from "@prisma/client"

export default async function DeveloperDashboard() {
    const session = await auth()

    if (!session?.user || !canAccessDevTools(session.user.role as Role)) {
        redirect("/admin")
    }

    return (
        <div className="space-y-8 p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col space-y-2">
                <h2 className="text-3xl font-extrabold tracking-tight text-gradient w-fit">Herramientas de Desarrollador</h2>
                <p className="text-muted-foreground">Diagnóstico del sistema y estado de los servicios.</p>
            </div>

            <SystemInfo />
        </div>
    )
}
