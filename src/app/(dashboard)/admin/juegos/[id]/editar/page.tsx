
import { GameForm } from "@/components/admin/game-form"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"

export default async function EditGamePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const game = await prisma.game.findUnique({
        where: { id }
    })

    if (!game) {
        notFound()
    }

    return (
        <div className="space-y-6 max-w-4xl mx-auto py-8 text-foreground">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-bold tracking-tight text-gradient w-fit">Editar Juego</h2>
                <p className="text-muted-foreground">Modifica la información del juego.</p>
            </div>
            {/* We pass the game object. Prisma returns Date objects for dates, but GameForm doesn't have dates yet so it's fine. 
                Wait, GameForm initialData needs to match. 
                GameForm expects: id, title, description, genre, version, playUrl, thumbnailUrl.
                Prisma Game has relevant fields.
            */}
            <GameForm initialData={game} />
        </div>
    )
}
