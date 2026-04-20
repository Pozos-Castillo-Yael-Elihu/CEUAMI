import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function BlogPage() {
    const posts = await prisma.post.findMany({
        where: { published: true },
        orderBy: { createdAt: 'desc' },
        include: { author: true }
    })

    // Get unique categories if you had them, or manually defined
    const categories = ["Noticias", "Tecnología", "Comunidad"]

    return (
        <div className="container py-12 px-4 md:px-8 animate-in fade-in duration-700">
            <div className="mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight text-gradient inline-block mb-2">Boletín CEUAMI</h1>
                <p className="text-xl text-muted-foreground">Noticias, artículos y novedades del capítulo.</p>
            </div>

            <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
                <div className="space-y-8">
                    {posts.length === 0 ? (
                        <div className="p-8 glass-card rounded-xl text-center text-muted-foreground">
                            No hay publicaciones recientes.
                        </div>
                    ) : (
                        posts.map(post => (
                            <Card key={post.id} className="glass-card border-l-4 border-l-primary/50 overflow-hidden hover:bg-muted/5 transition-colors">
                                <CardHeader>
                                    <CardTitle className="text-2xl font-bold">{post.title}</CardTitle>
                                    <CardDescription>
                                        Publicado el {new Date(post.createdAt).toLocaleDateString()} por <span className="font-medium text-foreground">{post.author.name}</span>
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="mb-6 text-muted-foreground leading-relaxed">
                                        {post.excerpt || post.content.substring(0, 150) + "..."}
                                    </p>
                                    <Link href={`/blog/${post.slug}`}>
                                        <Button variant="link" className="px-0 text-primary font-semibold group">
                                            Leer artículo completo
                                            <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-primary"></span>
                                        </Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>

                <div className="space-y-8">
                    <Card className="glass-card sticky top-24">
                        <CardHeader>
                            <CardTitle className="text-lg font-semibold">Explorar Categorías</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {categories.map(cat => (
                                <div key={cat} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors group">
                                    <span className="text-sm font-medium">{cat}</span>
                                    <div className="h-1.5 w-1.5 rounded-full bg-primary/30 group-hover:bg-primary transition-colors" />
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
