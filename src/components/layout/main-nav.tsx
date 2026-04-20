
import Link from "next/link"
import { cn } from "@/lib/utils"

export function MainNav({
    className,
    ...props
}: React.HTMLAttributes<HTMLElement>) {
    return (
        <nav
            className={cn("flex items-center space-x-4 lg:space-x-6", className)}
            {...props}
        >
            <Link href="/" className="text-sm font-medium transition-colors hover:text-primary">
                Inicio
            </Link>
            <Link href="/eventos" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                Eventos
            </Link>
            <Link href="/talleres" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                Talleres
            </Link>
            <Link href="/blog" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                Blog
            </Link>
            <Link href="/juegos" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                Juegos
            </Link>
            <Link href="/miembros" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                Miembros
            </Link>
            <Link href="/asesorias" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                Asesorías
            </Link>
            <Link href="/servicios" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                Trámites
            </Link>
        </nav>
    )
}
