
import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Plus, Pencil, ExternalLink } from "lucide-react"
import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { Badge } from "@/components/ui/badge"
import { DeleteGameButton } from "@/components/admin/delete-game-button"

export default async function AdminGamesPage() {
    const games = await prisma.game.findMany({
        orderBy: { createdAt: 'desc' },
        include: { author: { select: { name: true } } }
    })

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Juegos Publicados</h2>
                    <p className="text-muted-foreground">Gestiona el catálogo de videojuegos de la comunidad.</p>
                </div>
                <Link href="/admin/juegos/nuevo">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Publicar Juego
                    </Button>
                </Link>
            </div>

            <div className="border rounded-lg glass-card overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Título</TableHead>
                            <TableHead>Género</TableHead>
                            <TableHead>Versión</TableHead>
                            <TableHead>Autor</TableHead>
                            <TableHead>Enlace</TableHead>
                            <TableHead className="text-right">Acciones</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {games.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                                    No hay juegos registrados.
                                </TableCell>
                            </TableRow>
                        ) : (
                            games.map((game) => (
                                <TableRow key={game.id}>
                                    <TableCell className="font-medium">{game.title}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{game.genre || "N/A"}</Badge>
                                    </TableCell>
                                    <TableCell>{game.version}</TableCell>
                                    <TableCell>{game.author.name || "Desconocido"}</TableCell>
                                    <TableCell>
                                        {game.playUrl ? (
                                            <a href={game.playUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                                                Jugar <ExternalLink className="h-3 w-3" />
                                            </a>
                                        ) : (
                                            <span className="text-muted-foreground">-</span>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-right space-x-2">
                                        <Link href={`/admin/juegos/${game.id}/editar`}>
                                            <Button variant="ghost" size="icon">
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <DeleteGameButton id={game.id} />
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
