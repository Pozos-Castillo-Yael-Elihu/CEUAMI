
import { ProjectForm } from "@/components/admin/project-form"

export default function NewProjectPage() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-gradient inline-block">Registrar Proyecto</h2>
                <p className="text-muted-foreground">Añade un nuevo proyecto al portafolio del capítulo.</p>
            </div>

            <div className="p-6 border rounded-lg glass-card">
                <ProjectForm />
            </div>
        </div>
    )
}
