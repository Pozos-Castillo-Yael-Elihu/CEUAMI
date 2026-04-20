
"use client"

import * as React from "react"
import Link from "next/link"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

export function MobileNav() {
    const [open, setOpen] = React.useState(false)

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 lg:hidden">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Link href="/" onClick={() => setOpen(false)} className="flex items-center px-4">
                    <span className="font-bold text-lg text-primary">CEUAMI</span>
                </Link>
                <div className="flex flex-col space-y-4 pt-6 px-4">
                    <MobileLink href="/" onOpenChange={setOpen}>Inicio</MobileLink>
                    <MobileLink href="/eventos" onOpenChange={setOpen}>Eventos</MobileLink>
                    <MobileLink href="/talleres" onOpenChange={setOpen}>Talleres</MobileLink>
                    <MobileLink href="/blog" onOpenChange={setOpen}>Blog</MobileLink>
                    <MobileLink href="/juegos" onOpenChange={setOpen}>Juegos</MobileLink>
                    <MobileLink href="/miembros" onOpenChange={setOpen}>Miembros</MobileLink>
                    <MobileLink href="/asesorias" onOpenChange={setOpen}>Asesorías</MobileLink>
                    <MobileLink href="/servicios" onOpenChange={setOpen}>Trámites</MobileLink>
                </div>
            </SheetContent>
        </Sheet>
    )
}

interface MobileLinkProps extends React.PropsWithChildren {
    href: string
    onOpenChange?: (open: boolean) => void
    className?: string
}

function MobileLink({
    href,
    onOpenChange,
    className,
    children,
    ...props
}: MobileLinkProps) {
    return (
        <Link
            href={href}
            onClick={() => {
                onOpenChange?.(false)
            }}
            className={cn("text-lg font-medium transition-colors hover:text-primary", className)}
            {...props}
        >
            {children}
        </Link>
    )
}
