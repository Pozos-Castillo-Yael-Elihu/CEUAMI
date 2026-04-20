
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Users, Calendar, Activity, FileText, Gamepad2, ArrowUpRight, FolderGit2, BookOpen } from "lucide-react"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function AdminDashboardPage() {
    const [
        memberCount,
        eventCount,
        requestCount,
        postCount,
        gameCount,
        projectCount,
        advisingCount
    ] = await Promise.all([
        prisma.user.count(),
        prisma.event.count(),
        prisma.serviceRequest.count({ where: { status: 'PENDING' } }),
        prisma.post.count(),
        prisma.game.count(),
        prisma.project.count(),
        prisma.advisingSession.count({ where: { status: 'PENDING' } })
    ])

    const adminModules = [
        {
            title: "Gestión de Miembros",
            description: "Administrar usuarios, roles y permisos.",
            href: "/admin/miembros",
            icon: <Users className="h-6 w-6 text-indigo-500" />,
            count: memberCount,
            color: "bg-indigo-500/10"
        },
        {
            title: "Gestionar Eventos",
            description: "Crear, editar y organizar talleres y conferencias.",
            href: "/admin/eventos",
            icon: <Calendar className="h-6 w-6 text-blue-500" />,
            count: eventCount,
            color: "bg-blue-500/10"
        },
        {
            title: "Blog y Noticias",
            description: "Publicar artículos y novedades para la comunidad.",
            href: "/admin/blog",
            icon: <FileText className="h-6 w-6 text-orange-500" />,
            count: postCount,
            color: "bg-orange-500/10"
        },
        {
            title: "Catálogo de Juegos",
            description: "Administrar los videojuegos subidos.",
            href: "/admin/juegos",
            icon: <Gamepad2 className="h-6 w-6 text-purple-500" />,
            count: gameCount,
            color: "bg-purple-500/10"
        },
        {
            title: "Proyectos Estudiantiles",
            description: "Gestionar el portafolio de proyectos.",
            href: "/admin/proyectos",
            icon: <FolderGit2 className="h-6 w-6 text-cyan-500" />,
            count: projectCount,
            color: "bg-cyan-500/10"
        },
        {
            title: "Asesorías Académicas",
            description: "Gestionar solicitudes de mentoría.",
            href: "/admin/asesorias",
            icon: <BookOpen className="h-6 w-6 text-pink-500" />,
            count: advisingCount,
            color: "bg-pink-500/10"
        },
        {
            title: "Solicitudes de Servicio",
            description: "Revisar instalaciones y membresías.",
            href: "/admin/solicitudes",
            icon: <Activity className="h-6 w-6 text-green-500" />,
            count: requestCount,
            color: "bg-green-500/10"
        },
    ]

    return (
        <div className="space-y-8 p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col space-y-2">
                <h2 className="text-4xl font-extrabold tracking-tight text-gradient w-fit">Panel de Control</h2>
                <p className="text-muted-foreground">Bienvenido al centro de administración del CEUAMI.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="glass-card">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Usuarios</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{memberCount}</div>
                    </CardContent>
                </Card>
                <Card className="glass-card">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Asesorías Pendientes</CardTitle>
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{advisingCount}</div>
                    </CardContent>
                </Card>
                <Card className="glass-card">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Solicitudes Pendientes</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{requestCount}</div>
                    </CardContent>
                </Card>
                <Card className="glass-card">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Proyectos Totales</CardTitle>
                        <FolderGit2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{projectCount}</div>
                    </CardContent>
                </Card>
            </div>

            <h3 className="text-xl font-semibold mt-8 mb-4">Herramientas de Gestión</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {adminModules.map((module) => (
                    <Link href={module.href} key={module.href} className="group h-full">
                        <Card className="h-full border-muted/40 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden relative">
                            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-transparent to-primary/5`} />
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div className={`p-3 rounded-xl ${module.color}`}>
                                        {module.icon}
                                    </div>
                                    <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                </div>
                                <CardTitle className="mt-4 text-xl">{module.title}</CardTitle>
                                <CardDescription>{module.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-xs font-semibold text-muted-foreground bg-muted/50 w-fit px-2 py-1 rounded-md">
                                    {module.count} registros
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}
