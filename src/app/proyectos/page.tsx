
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FolderGit2, Github, ExternalLink } from "lucide-react"
import { prisma } from "@/lib/prisma"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default async function ProjectsPage() {
    const projects = await prisma.project.findMany({
        orderBy: { createdAt: 'desc' },
        include: { author: { select: { name: true, image: true } } }
    })

    return (
        <div className="container py-12 px-4 md:px-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="mb-12 text-center relative z-10">
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 blur-3xl rounded-full transform -translate-y-1/2 scale-75" />
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl text-gradient inline-flex items-center gap-3 mb-4">
                    <FolderGit2 className="h-10 w-10 md:h-12 md:w-12 text-primary" />
                    Proyectos CEUAMI
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Innovación y desarrollo tecnológico creado por estudiantes.
                </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {projects.length === 0 ? (
                    <div className="col-span-full flex flex-col items-center justify-center py-20 text-muted-foreground glass-card rounded-2xl">
                        <FolderGit2 className="h-16 w-16 mb-6 opacity-20" />
                        <h3 className="text-xl font-semibold">Próximamente</h3>
                        <p>El portafolio se está actualizando.</p>
                    </div>
                ) : (
                    projects.map((project, index) => (
                        <Card key={project.id} className="glass-card flex flex-col hover:shadow-lg transition-all duration-300 border-muted/40 hover:border-primary/30" style={{ animationDelay: `${index * 100}ms` }}>
                            <CardHeader>
                                <div className="flex justify-between items-start mb-2">
                                    <Badge variant="outline" className={`${project.status === 'Completado' ? 'bg-green-500/5 text-green-600 border-green-500/20' : 'bg-yellow-500/5 text-yellow-600 border-yellow-500/20'}`}>
                                        {project.status || "En Desarrollo"}
                                    </Badge>
                                </div>
                                <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-1 space-y-4">
                                <p className="text-sm text-muted-foreground line-clamp-3">
                                    {project.description}
                                </p>
                                <div className="flex items-center gap-2 pt-2">
                                    <Avatar className="h-6 w-6">
                                        <AvatarImage src={project.author.image || ""} />
                                        <AvatarFallback>{project.author.name?.slice(0, 1) || "?"}</AvatarFallback>
                                    </Avatar>
                                    <span className="text-xs text-muted-foreground">Por: {project.author.name || "Anónimo"}</span>
                                </div>
                            </CardContent>
                            <CardFooter className="grid grid-cols-2 gap-3 pt-4 border-t border-muted/20">
                                {project.repoUrl ? (
                                    <Button variant="outline" size="sm" className="w-full" asChild>
                                        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                                            <Github className="mr-2 h-4 w-4" /> Código
                                        </a>
                                    </Button>
                                ) : (
                                    <Button variant="outline" size="sm" disabled className="w-full opacity-50">
                                        <Github className="mr-2 h-4 w-4" /> Privado
                                    </Button>
                                )}

                                {project.demoUrl ? (
                                    <Button size="sm" className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0" asChild>
                                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink className="mr-2 h-4 w-4" /> Demo
                                        </a>
                                    </Button>
                                ) : (
                                    <Button size="sm" disabled className="w-full opacity-50">
                                        <ExternalLink className="mr-2 h-4 w-4" /> No Demo
                                    </Button>
                                )}
                            </CardFooter>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
