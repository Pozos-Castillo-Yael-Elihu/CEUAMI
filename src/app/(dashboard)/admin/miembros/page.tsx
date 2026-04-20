
import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { prisma } from "@/lib/prisma"
import { UserRoleSelect } from "@/components/admin/user-role-select"
import { auth } from "@/auth"
import { Role } from "@prisma/client"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default async function AdminMembersPage() {
    const session = await auth()
    const currentUserRole = session?.user?.role as Role

    const users = await prisma.user.findMany({
        orderBy: { createdAt: 'desc' }
    })

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-gradient inline-block">Miembros</h2>
                    <p className="text-muted-foreground">Gestión de usuarios y permisos.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" disabled>Exportar CSV</Button>
                </div>
            </div>

            <div className="border rounded-lg glass-card overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Usuario</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Matrícula / Carrera</TableHead>
                            <TableHead>Rol Actual</TableHead>
                            <TableHead>Fecha Ingreso</TableHead>
                            <TableHead className="text-right">Acciones</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell className="flex items-center gap-3">
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src={user.image || ""} />
                                        <AvatarFallback>{user.name?.slice(0, 2).toUpperCase() || "??"}</AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium">{user.name || "Sin nombre"}</span>
                                </TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-medium">{user.studentId || "-"}</span>
                                        <span className="text-[10px] text-muted-foreground">{user.major || ""}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline" className="mb-2 w-fit">
                                        {user.role}
                                    </Badge>
                                </TableCell>
                                <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>
                                <TableCell className="text-right">
                                    <UserRoleSelect
                                        userId={user.id}
                                        currentRole={user.role}
                                        currentUserRole={currentUserRole}
                                    />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
