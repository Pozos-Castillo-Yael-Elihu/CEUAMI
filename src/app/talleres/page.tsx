import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Laptop } from "lucide-react"
import { prisma } from "@/lib/prisma"

export default async function WorkshopsPage() {
    const workshops = await prisma.event.findMany({
        where: {
            type: "WORKSHOP",
        },
        orderBy: { date: 'asc' },
    })

    return (
        <div className="container py-12 px-4 md:px-8 max-w-7xl mx-auto animate-in fade-in zoom-in-95 duration-500">
            <div className="mb-12 text-center">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-gradient inline-block mb-4">Talleres</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Aprende nuevas habilidades con nuestros talleres prácticos, desde lo básico hasta nivel experto.
                </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {workshops.length === 0 ? (
                    <div className="col-span-full flex flex-col items-center justify-center py-16 text-muted-foreground glass-card rounded-xl">
                        <Laptop className="h-12 w-12 mb-4 opacity-20" />
                        <p className="text-lg">No hay talleres programados por el momento.</p>
                    </div>
                ) : (
                    workshops.map((workshop, index) => (
                        <Card key={workshop.id} className="glass-card flex flex-col border-0 bg-white/5 hover:bg-white/10 transition-colors duration-300" style={{ animationDelay: `${index * 150}ms` }}>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-blue-500/10 p-3 w-fit">
                                        <Laptop className="h-6 w-6 text-blue-500" />
                                    </div>
                                    {workshop.capacity && (
                                        <span className="text-xs font-mono bg-muted px-2 py-1 rounded text-muted-foreground">
                                            {workshop.capacity} lugares
                                        </span>
                                    )}
                                </div>
                                <CardTitle className="text-xl">{workshop.title}</CardTitle>
                                <CardDescription className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-blue-500" />
                                    {new Date(workshop.date).toLocaleString('es-MX', { dateStyle: 'long', timeStyle: 'short' })}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                                    {workshop.description}
                                </p>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">Inscribirse</Button>
                            </CardFooter>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
