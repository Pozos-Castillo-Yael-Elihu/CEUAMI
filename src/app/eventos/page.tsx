
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"
import { prisma } from "@/lib/prisma"

export default async function EventsPage() {
    const events = await prisma.event.findMany({
        where: {
            type: { not: "WORKSHOP" },
        },
        orderBy: { date: 'asc' },
    })

    return (
        <div className="container py-12 px-4 md:px-8 max-w-7xl mx-auto animate-in fade-in duration-500">
            <div className="mb-12 text-center">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-gradient inline-block mb-4">Eventos</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Conferencias, reuniones y actividades exclusivas de la comunidad.
                </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {events.length === 0 ? (
                    <div className="col-span-full flex flex-col items-center justify-center py-16 text-muted-foreground glass-card rounded-xl">
                        <Calendar className="h-12 w-12 mb-4 opacity-20" />
                        <p className="text-lg">No hay eventos programados por el momento.</p>
                    </div>
                ) : (
                    events.map((event, index) => (
                        <Card key={event.id} className="glass-card flex flex-col overflow-hidden hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 border-0 bg-white/5 data-[state=open]:animate-in data-[state=closed]:animate-out fade-in zoom-in-95" style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'both' }}>
                            {event.imageUrl && (
                                <div className="aspect-video w-full bg-muted relative overflow-hidden group">
                                    <img
                                        src={event.imageUrl}
                                        alt={event.title}
                                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
                                </div>
                            )}
                            <CardHeader>
                                <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary w-fit mb-2">
                                    {new Date(event.date).toLocaleDateString('es-MX', { month: 'long', day: 'numeric' })}
                                </div>
                                <CardTitle className="text-xl line-clamp-1">{event.title}</CardTitle>
                                <CardDescription className="flex items-center gap-2 mt-1">
                                    <Calendar className="h-4 w-4 text-primary" />
                                    {new Date(event.date).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                                    {event.description}
                                </p>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full rounded-full shadow-lg shadow-primary/20">Más Información</Button>
                            </CardFooter>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
