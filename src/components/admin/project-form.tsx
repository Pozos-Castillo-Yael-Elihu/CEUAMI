'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createProject, ProjectState } from "@/lib/actions/projects"
import { useActionState } from "react"
import { Loader2 } from "lucide-react"

const initialState: ProjectState = { error: "", success: false }

export function ProjectForm() {
    const [state, action, isPending] = useActionState(createProject, initialState)

    return (
        <form action={action} className="space-y-6 max-w-2xl">
            <div className="space-y-2">
                <Label htmlFor="title">Título del Proyecto</Label>
                <Input id="title" name="title" placeholder="Ej. Sistema de Asistencias" required />
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea id="description" name="description" placeholder="¿De qué trata el proyecto? (Markdown soportado)" required className="min-h-[150px]" />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="status">Estado</Label>
                    <Select name="status" defaultValue="En Desarrollo">
                        <SelectTrigger>
                            <SelectValue placeholder="Selecciona estado" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="En Desarrollo">En Desarrollo</SelectItem>
                            <SelectItem value="Completado">Completado</SelectItem>
                            <SelectItem value="Mantenimiento">Mantenimiento</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="repoUrl">Repositorio (GitHub/GitLab)</Label>
                    <Input id="repoUrl" name="repoUrl" placeholder="https://github.com/usuario/repo" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="demoUrl">Demo URL (Opcional)</Label>
                    <Input id="demoUrl" name="demoUrl" placeholder="https://mi-proyecto.vercel.app" />
                </div>
            </div>

            {state?.error && <p className="text-red-500 text-sm">{state.error}</p>}

            <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Guardando...</> : "Crear Proyecto"}
            </Button>
        </form>
    )
}
