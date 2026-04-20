
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    LayoutDashboard,
    Users,
    Gamepad2,
    Settings,
    ClipboardList,
    Calendar,
    FileText
} from "lucide-react"
import { canAccessDevTools } from "@/lib/permissions"
import { Role } from "@prisma/client"

interface SidebarNavProps extends React.HTMLAttributes<HTMLElement> {
    userRole?: string | Role | null
}

export function Sidebar({ className, userRole, ...props }: SidebarNavProps) {
    const pathname = usePathname()

    const items = [
        { href: "/admin", title: "Resumen", icon: <LayoutDashboard className="mr-2 h-4 w-4" /> },
        { href: "/admin/eventos", title: "Eventos & Talleres", icon: <Calendar className="mr-2 h-4 w-4" /> },
        { href: "/admin/blog", title: "Publicaciones", icon: <FileText className="mr-2 h-4 w-4" /> },
        { href: "/admin/juegos", title: "Juegos", icon: <Gamepad2 className="mr-2 h-4 w-4" /> },
        { href: "/admin/miembros", title: "Miembros", icon: <Users className="mr-2 h-4 w-4" /> },
        { href: "/admin/solicitudes", title: "Solicitudes", icon: <ClipboardList className="mr-2 h-4 w-4" /> },
        { href: "/admin/configuracion", title: "Configuración", icon: <Settings className="mr-2 h-4 w-4" /> },
    ]

    if (canAccessDevTools(userRole as Role)) {
        items.push({
            href: "/admin/developer",
            title: "Herramientas Dev",
            icon: <Settings className="mr-2 h-4 w-4 text-red-500" />
        })
    }

    return (
        <nav
            className={cn(
                "flex space-x-2 md:flex-col md:space-x-0 md:space-y-1 p-4",
                className
            )}
            {...props}
        >
            <div className="mb-4 px-2 hidden md:block">
                <h2 className="text-lg font-semibold tracking-tight">Admin Console</h2>
                <p className="text-sm text-muted-foreground">CEUAMI Management</p>
            </div>
            {items.map((item) => (
                <Button
                    key={item.href}
                    variant={pathname === item.href ? "secondary" : "ghost"}
                    className={cn("justify-start", pathname === item.href && "bg-muted")}
                    asChild
                >
                    <Link href={item.href}>
                        {item.icon}
                        <span className="hidden md:inline-block">{item.title}</span>
                    </Link>
                </Button>
            ))}
        </nav>
    )
}
