import { auth } from "@/auth"
import { redirect } from "next/navigation"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

import { getRoleName, canAccessDashboard, canAccessDevTools } from "@/lib/permissions"
import { Role } from "@prisma/client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Settings } from "lucide-react"

export default async function ProfilePage() {
    const session = await auth()

    if (!session?.user) {
        redirect("/login")
    }

    const { user } = session
    const initials = user.name
        ?.split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2) || "U"

    // Convert string role to enum type for helpers
    // Note: session.user.role is typed as string in some contexts but contains valid Role strings
    const roleString = user.role as Role

    return (
        <div className="container py-10">
            <h1 className="text-3xl font-bold mb-8">Mi Perfil</h1>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Información Personal</CardTitle>
                        <CardDescription>Tus datos de cuenta</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-6">
                        <div className="flex items-center gap-4">
                            <Avatar className="h-20 w-20">
                                <AvatarImage src={user.image || ""} alt={user.name || ""} />
                                <AvatarFallback className="text-lg">{initials}</AvatarFallback>
                            </Avatar>
                            <div>
                                <h2 className="text-xl font-semibold">{user.name}</h2>
                                <p className="text-muted-foreground">{user.email}</p>
                                <div className="mt-2">
                                    <Badge variant="secondary" className="px-3 py-1 text-sm">
                                        {getRoleName(roleString)}
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Permissions & Access Section */}
                {(canAccessDashboard(roleString) || canAccessDevTools(roleString)) && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Acceso Administrativo</CardTitle>
                            <CardDescription>Herramientas y paneles disponibles para tu rango</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-3">
                            {canAccessDashboard(roleString) && (
                                <div className="flex items-center justify-between p-3 border rounded-lg bg-muted/20">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-primary/10 rounded-full">
                                            <LayoutDashboard className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-medium">Panel de Administración</h3>
                                            <p className="text-xs text-muted-foreground">Gestionar usuarios, eventos y contenido</p>
                                        </div>
                                    </div>
                                    <Button asChild size="sm" variant="outline">
                                        <Link href="/dashboard">Acceder</Link>
                                    </Button>
                                </div>
                            )}

                            {canAccessDevTools(roleString) && (
                                <div className="flex items-center justify-between p-3 border rounded-lg bg-orange-500/10 dark:bg-orange-500/20">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-orange-500/20 rounded-full">
                                            <Settings className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                                        </div>
                                        <div>
                                            <h3 className="font-medium">Herramientas de Desarrollador</h3>
                                            <p className="text-xs text-muted-foreground">Configuración avanzada y logs</p>
                                        </div>
                                    </div>
                                    <Button asChild size="sm" variant="outline">
                                        <Link href="/dashboard">Acceder</Link>
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                )}

                <Card className={canAccessDashboard(roleString) ? "md:col-span-2" : ""}>
                    <CardHeader>
                        <CardTitle>Actividad Reciente</CardTitle>
                        <CardDescription>Tu historial de participación</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">Próximamente verás tus eventos y talleres inscritos aquí.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
