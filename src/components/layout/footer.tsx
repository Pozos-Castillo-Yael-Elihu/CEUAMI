
import Link from "next/link"

export function SiteFooter() {
    return (
        <footer className="border-t py-6 md:py-0">
            <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row px-4 md:px-8">
                <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                    © {new Date().getFullYear()} CEUAMI. Built with Next.js & Tailwind CSS.
                </p>
                <div className="flex gap-4">
                    <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary">GitHub</Link>
                    <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary">Facebook</Link>
                </div>
            </div>
        </footer>
    )
}
