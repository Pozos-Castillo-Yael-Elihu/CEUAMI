
"use client"

import { useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createGame, updateGame } from "@/lib/actions/admin"

interface GameFormProps {
    initialData?: {
        id: string
        title: string
        description: string
        genre: string | null
        version: string | null
        playUrl: string | null
        thumbnailUrl: string | null
    }
}

export function GameForm({ initialData }: GameFormProps) {
    const [isPending, startTransition] = useTransition()

    const formAction = initialData
        ? updateGame.bind(null, initialData.id)
        : createGame

    return (
        <form action={formAction} className="space-y-8 glass-card p-8 rounded-xl animate-in fade-in duration-500">
            <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="title" className="text-lg font-semibold">Título del Juego</Label>
                    <Input
                        id="title"
                        name="title"
                        placeholder="Ej. Space Invaders Remake"
                        required
                        defaultValue={initialData?.title}
                        className="bg-background/50 border-input/50 focus:border-primary"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="genre" className="text-lg font-semibold">Género</Label>
                    <Input
                        id="genre"
                        name="genre"
                        placeholder="Ej. Arcade, RPG, Puzzle"
                        defaultValue={initialData?.genre || ""}
                        className="bg-background/50 border-input/50"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="version" className="text-lg font-semibold">Versión</Label>
                    <Input
                        id="version"
                        name="version"
                        placeholder="v1.0.0"
                        defaultValue={initialData?.version || "1.0"}
                        className="bg-background/50 border-input/50"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="playUrl" className="text-lg font-semibold">Enlace del Juego (Play/Download)</Label>
                    <Input
                        id="playUrl"
                        name="playUrl"
                        placeholder="https://itch.io/..."
                        defaultValue={initialData?.playUrl || ""}
                        className="bg-background/50 border-input/50"
                    />
                    <p className="text-xs text-muted-foreground">URL donde se hospeda el juego (Web o descarga).</p>
                </div>
                <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="thumbnailUrl" className="text-lg font-semibold">Portada (URL)</Label>
                    <Input
                        id="thumbnailUrl"
                        name="thumbnailUrl"
                        placeholder="https://..."
                        defaultValue={initialData?.thumbnailUrl || ""}
                        className="bg-background/50 border-input/50"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="description" className="text-lg font-semibold">Descripción</Label>
                <Textarea
                    id="description"
                    name="description"
                    placeholder="Describe las mecánicas y la historia..."
                    required
                    className="min-h-[150px] bg-background/50 border-input/50"
                    defaultValue={initialData?.description}
                />
            </div>

            <div className="flex justify-end gap-4 pt-4">
                <Button variant="outline" type="button" onClick={() => window.history.back()} className="hover:bg-destructive/10 hover:text-destructive">Cancelar</Button>
                <Button type="submit" disabled={isPending} className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg">
                    {isPending ? "Publicando..." : (initialData ? "Actualizar Juego" : "Publicar Juego")}
                </Button>
            </div>
        </form>
    )
}
