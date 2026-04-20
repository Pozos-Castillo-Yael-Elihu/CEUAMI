
import { GameForm } from "@/components/admin/game-form"

export default function NewGamePage() {
    return (
        <div className="space-y-6 max-w-4xl mx-auto py-8">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-bold tracking-tight text-gradient w-fit">Publicar Nuevo Juego</h2>
                <p className="text-muted-foreground">Sube un nuevo proyecto al catálogo de CEUAMI.</p>
            </div>
            <GameForm />
        </div>
    )
}
