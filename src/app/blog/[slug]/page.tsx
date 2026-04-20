
import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, User, Tag } from "lucide-react"
import Link from "next/link"

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
    const post = await prisma.post.findUnique({
        where: { slug: params.slug },
        include: { author: true }
    })

    if (!post) {
        notFound() // Returns 404 page
    }

    return (
        <article className="container py-12 px-4 md:px-8 max-w-4xl mx-auto animate-in fade-in duration-700">
            <Link href="/blog">
                <Button variant="ghost" className="mb-8 hover:bg-muted/50 -ml-4 text-muted-foreground">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver al Blog
                </Button>
            </Link>

            <header className="mb-10 space-y-6">
                <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-4">
                    {post.category && (
                        <Badge variant="secondary" className="bg-primary/10 text-primary border-0">
                            <Tag className="mr-1 h-3 w-3" />
                            {post.category}
                        </Badge>
                    )}
                    <div className="flex items-center">
                        <Calendar className="mr-1 h-3 w-3" />
                        {new Date(post.createdAt).toLocaleDateString("es-MX", {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </div>
                </div>

                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
                    {post.title}
                </h1>

                <div className="flex items-center gap-3 pt-4 border-t w-fit pr-8">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg">
                        {post.author.name ? post.author.name[0].toUpperCase() : <User className="h-5 w-5" />}
                    </div>
                    <div>
                        <p className="font-semibold text-sm">{post.author.name || "Autor Desconocido"}</p>
                        <p className="text-xs text-muted-foreground">{post.author.email}</p>
                    </div>
                </div>
            </header>

            {/* Content Body */}
            <div className="prose prose-lg dark:prose-invert max-w-none 
                prose-headings:text-foreground prose-headings:font-bold 
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                prose-blockquote:border-primary prose-blockquote:bg-muted/30 prose-blockquote:p-4 prose-blockquote:rounded-r-lg
                prose-img:rounded-xl prose-img:shadow-lg"
            >
                {/* 
                    Ideally we would use a markdown parser like 'react-markdown' here.
                    For now, we simply render text. If content contains raw HTML, be careful with XSS.
                    Assuming content is plain text or safe HTML if using a library.
                    Since we don't have a parser installed yet, we'll display as paragraphs for now.
                */}
                <div className="whitespace-pre-wrap font-sans">
                    {post.content}
                </div>
            </div>
        </article>
    )
}
