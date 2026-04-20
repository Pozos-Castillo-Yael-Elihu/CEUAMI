
import { PostForm } from "@/components/admin/post-form"

export default function NewPostPage() {
    return (
        <div className="space-y-6 max-w-4xl mx-auto py-8">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-bold tracking-tight text-gradient w-fit">Nueva Publicación</h2>
                <p className="text-muted-foreground">Crea un artículo para el blog o boletín.</p>
            </div>
            <PostForm />
        </div>
    )
}
