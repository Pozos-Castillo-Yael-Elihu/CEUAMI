
import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { prisma } from "@/lib/prisma"
import Link from "next/link"
import { Plus, Trash2, Github, ExternalLink } from "lucide-react"
import { DeleteProjectButton } from "@/components/admin/delete-project-button"

export default async function AdminProjectsPage() {
    const projects = await prisma.project.findMany({
        orderBy: { createdAt: 'desc' },
        include: { author: { select: { name: true } } }
    })

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-gradient inline-block">Catálogo de Proyectos</h2>
                    <p className="text-muted-foreground">Administra el portafolio de proyectos estudiantiles.</p>
                </div>
                <Button asChild className="bg-gradient-to-r from-blue-600 to-purple-600">
                    <Link href="/admin/proyectos/nuevo">
                        <Plus className="mr-2 h-4 w-4" /> Nuevo Proyecto
                    </Link>
                </Button>
            </div>

            <div className="border rounded-lg glass-card overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Título</TableHead>
                            <TableHead>Autor</TableHead>
                            <TableHead>Estado</TableHead>
                            <TableHead>Enlaces</TableHead>
                            <TableHead className="text-right">Acciones</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {projects.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                    No hay proyectos registrados.
                                </TableCell>
                            </TableRow>
                        ) : (
                            projects.map((project) => (
                                <TableRow key={project.id}>
                                    <TableCell className="font-medium">{project.title}</TableCell>
                                    <TableCell>{project.author.name}</TableCell>
                                    <TableCell>
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${project.status === 'Completado' ? 'bg-green-500/10 text-green-600' : 'bg-yellow-500/10 text-yellow-600'
                                            }`}>
                                            {project.status || "En desarrollo"}
                                        </span>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex gap-2">
                                            {project.repoUrl && (
                                                <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">
                                                    <Github className="h-4 w-4" />
                                                </a>
                                            )}
                                            {project.demoUrl && (
                                                <a href={project.demoUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">
                                                    <ExternalLink className="h-4 w-4" />
                                                </a>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DeleteProjectButton id={project.id} />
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
