
"use client"

import { useTransition, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { createPost, updatePost } from "@/lib/actions/admin"

interface PostFormProps {
    initialData?: {
        id: string
        title: string
        excerpt: string | null
        content: string
        category: string | null
        published: boolean
        publishedAt: Date | null
    }
}

export function PostForm({ initialData }: PostFormProps) {
    const [isPending, startTransition] = useTransition()
    const [isPublished, setIsPublished] = useState(initialData?.published || false)

    // Helper to format date for datetime-local
    const formatDate = (date: Date) => {
        const d = new Date(date)
        d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
        return d.toISOString().slice(0, 16)
    }

    const formAction = initialData
        ? updatePost.bind(null, initialData.id)
        : createPost

    return (
        <form action={formAction} className="space-y-8 glass-card p-8 rounded-xl animate-in fade-in duration-500">
            <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="title" className="text-lg font-semibold">Título de la Publicación</Label>
                    <Input
                        id="title"
                        name="title"
                        placeholder="Ej. Resumen de actividades del trimestre"
                        required
                        defaultValue={initialData?.title}
                        className="bg-background/50 border-input/50 text-lg py-6"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="category" className="text-lg font-semibold">Categoría</Label>
                    <Input
                        id="category"
                        name="category"
                        placeholder="Ej. Noticias, Tecnología, Comunidad"
                        defaultValue={initialData?.category || "Noticias"}
                        className="bg-background/50 border-input/50"
                    />
                </div>

                <div className="space-y-4 md:col-span-2 p-6 border rounded-lg bg-background/30">
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <Label htmlFor="published" className="text-base font-semibold">Estado de Publicación</Label>
                            <p className="text-sm text-muted-foreground">
                                {isPublished ? "La publicación será visible." : "Guardar como borrador."}
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Label htmlFor="published">{isPublished ? "Publicado" : "Borrador"}</Label>
                            <Switch
                                id="published"
                                name="published"
                                checked={isPublished}
                                onCheckedChange={setIsPublished}
                            />
                        </div>
                    </div>

                    {isPublished && (
                        <div className="pt-4 border-t mt-4 animate-in slide-in-from-top-2">
                            <Label htmlFor="publishedAt">Programar Publicación (Opcional)</Label>
                            <Input
                                id="publishedAt"
                                name="publishedAt"
                                type="datetime-local"
                                className="mt-2 max-w-xs bg-background/50"
                                defaultValue={initialData?.publishedAt ? formatDate(initialData.publishedAt) : ""}
                            />
                            <p className="text-xs text-muted-foreground mt-1">
                                Si se deja vacío, se publicará inmediatamente. Si se selecciona una fecha futura, se programará.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="excerpt" className="text-lg font-semibold">Extracto (Resumen)</Label>
                <Textarea
                    id="excerpt"
                    name="excerpt"
                    placeholder="Un breve resumen que aparecerá en las tarjetas..."
                    className="min-h-[80px] bg-background/50 border-input/50"
                    defaultValue={initialData?.excerpt || ""}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="content" className="text-lg font-semibold">Contenido Principal</Label>
                <Textarea
                    id="content"
                    name="content"
                    placeholder="Escribe aquí el contenido completo..."
                    required
                    className="min-h-[300px] font-mono text-sm bg-background/50 border-input/50"
                    defaultValue={initialData?.content}
                />
                <p className="text-xs text-muted-foreground text-right">Se recomienda usar Markdown.</p>
            </div>

            <div className="flex justify-end gap-4 pt-4">
                <Button variant="outline" type="button" onClick={() => window.history.back()} className="hover:bg-destructive/10 hover:text-destructive">Cancelar</Button>
                <Button type="submit" disabled={isPending} className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
                    {isPending ? "Guardando..." : (
                        initialData ? "Actualizar Publicación" : (isPublished ? "Publicar" : "Guardar Borrador")
                    )}
                </Button>
            </div>
        </form>
    )
}
