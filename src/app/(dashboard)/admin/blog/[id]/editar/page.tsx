
import { PostForm } from "@/components/admin/post-form"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const post = await prisma.post.findUnique({
        where: { id }
    })

    if (!post) {
        notFound()
    }

    return (
        <div className="space-y-6 max-w-4xl mx-auto py-8">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-bold tracking-tight text-gradient w-fit">Editar Publicación</h2>
                <p className="text-muted-foreground">Actualiza el contenido o cambia el estado de publicación.</p>
            </div>
            <PostForm initialData={post} />
        </div>
    )
}
