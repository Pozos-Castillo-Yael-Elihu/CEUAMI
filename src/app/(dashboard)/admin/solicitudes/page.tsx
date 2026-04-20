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
import { RequestActions } from "@/components/admin/request-actions"

export default async function AdminRequestsPage() {
    const requests = await prisma.serviceRequest.findMany({
        orderBy: { createdAt: 'desc' },
        include: { requester: { select: { name: true, email: true } } }
    })

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-gradient inline-block">Solicitudes de Servicios</h2>
                <p className="text-muted-foreground">Instalación de software, membresías y otros servicios.</p>
            </div>

            <div className="border rounded-lg glass-card overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Solicitante</TableHead>
                            <TableHead>Tipo</TableHead>
                            <TableHead>Detalle</TableHead>
                            <TableHead>Fecha</TableHead>
                            <TableHead>Estado</TableHead>
                            <TableHead className="text-right">Acciones</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {requests.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                                    No hay solicitudes pendientes.
                                </TableCell>
                            </TableRow>
                        ) : (
                            requests.map((request) => (
                                <TableRow key={request.id}>
                                    <TableCell>
                                        <div className="font-medium">{request.requester?.name || request.guestName || "Anónimo"}</div>
                                        <div className="text-xs text-muted-foreground">{request.requester?.email || request.guestEmail || "-"}</div>
                                    </TableCell>
                                    <TableCell>{request.type}</TableCell>
                                    <TableCell className="max-w-[200px] truncate" title={request.details || ""}>
                                        {request.details || "-"}
                                    </TableCell>
                                    <TableCell>{new Date(request.createdAt).toLocaleDateString()}</TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            request.status === 'APPROVED' ? 'default' :
                                                request.status === 'REJECTED' ? 'destructive' : 'secondary'
                                        }>
                                            {request.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {request.status === 'PENDING' && (
                                            <RequestActions id={request.id} />
                                        )}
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
