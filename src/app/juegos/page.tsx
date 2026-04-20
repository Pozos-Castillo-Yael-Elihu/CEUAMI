
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Gamepad2 } from "lucide-react"
import { prisma } from "@/lib/prisma"

export default async function GamesPage() {
    const games = await prisma.game.findMany({
        orderBy: { createdAt: 'desc' },
    })

    return (
        <div className="container py-12 px-4 md:px-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="mb-12 text-center relative z-10">
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-500/10 to-blue-500/10 blur-3xl rounded-full transform -translate-y-1/2 scale-75" />
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl text-gradient inline-flex items-center gap-3 mb-4">
                    <Gamepad2 className="h-10 w-10 md:h-12 md:w-12 text-primary" />
                    Arcade CEUAMI
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Explora y juega los títulos desarrollados por el talento de nuestra comunidad.
                </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {games.length === 0 ? (
                    <div className="col-span-full flex flex-col items-center justify-center py-20 text-muted-foreground glass-card rounded-2xl">
                        <Gamepad2 className="h-16 w-16 mb-6 opacity-20" />
                        <h3 className="text-xl font-semibold">Próximamente</h3>
                        <p>Estamos preparando los primeros lanzamientos.</p>
                    </div>
                ) : (
                    games.map((game, index) => (
                        <Card key={game.id} className="glass-card overflow-hidden flex flex-col hover:scale-105 transition-all duration-300 border-0 group shadow-lg shadow-purple-500/5 bg-slate-900/40" style={{ animationDelay: `${index * 100}ms` }}>
                            <div className="aspect-square bg-slate-950 flex items-center justify-center relative overflow-hidden">
                                {game.thumbnailUrl ? (
                                    <img src={game.thumbnailUrl} alt={game.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100" />
                                ) : (
                                    <span className="text-6xl filter grayscale group-hover:grayscale-0 transition-all duration-500">👾</span>
                                )}
                                {/* Overlay gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                            <CardHeader className="relative">
                                <CardTitle className="text-lg font-bold text-white group-hover:text-primary transition-colors">{game.title}</CardTitle>
                                <div className="absolute top-2 right-4">
                                    <span className="text-[10px] font-mono bg-white/10 text-white px-2 py-0.5 rounded-sm backdrop-blur-md">
                                        v{game.version}
                                    </span>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <p className="text-sm text-gray-400 line-clamp-2">{game.description}</p>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 border-0 text-white shadow-lg shadow-purple-500/20" asChild>
                                    <a href={game.playUrl || '#'} target="_blank" rel="noopener noreferrer">
                                        play_now.exe
                                    </a>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
