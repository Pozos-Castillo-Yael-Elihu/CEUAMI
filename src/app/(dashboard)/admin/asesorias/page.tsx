
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { prisma } from "@/lib/prisma"
import { AdvisingStatusSelect } from "@/components/admin/advising-status-select"

export default async function AdminAdvisingPage() {
    const sessions = await prisma.advisingSession.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            student: { select: { name: true, email: true } },
            mentor: { select: { name: true } }
        }
    })

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-gradient inline-block">Asesorías Solicitadas</h2>
                <p className="text-muted-foreground">Gestiona las peticiones de mentoría académica.</p>
            </div>

            <div className="border rounded-lg glass-card overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Estudiante / Solicitante</TableHead>
                            <TableHead>Tema</TableHead>
                            <TableHead>Detalle</TableHead>
                            <TableHead>Mentor Asignado</TableHead>
                            <TableHead>Fecha Solicitud</TableHead>
                            <TableHead className="text-right">Estado</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sessions.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                                    No hay solicitudes de asesoría.
                                </TableCell>
                            </TableRow>
                        ) : (
                            sessions.map((session) => (
                                <TableRow key={session.id}>
                                    <TableCell>
                                        <div className="font-medium">{session.student?.name || session.guestName || "Anónimo"}</div>
                                        <div className="text-xs text-muted-foreground">{session.student?.email || session.guestEmail || "-"}</div>
                                    </TableCell>
                                    <TableCell className="font-medium">{session.topic}</TableCell>
                                    <TableCell className="max-w-[200px] truncate" title={session.description || ""}>
                                        {session.description || "-"}
                                    </TableCell>
                                    <TableCell>
                                        {session.mentor?.name || <span className="text-muted-foreground italic">Sin asignar</span>}
                                    </TableCell>
                                    <TableCell>{new Date(session.createdAt).toLocaleDateString()}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end">
                                            <AdvisingStatusSelect id={session.id} currentStatus={session.status} />
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
