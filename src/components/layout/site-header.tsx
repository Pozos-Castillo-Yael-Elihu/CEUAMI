import { MainNav } from "@/components/layout/main-nav"
import { MobileNav } from "@/components/layout/mobile-nav"
import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { auth } from "@/auth"
import { UserNav } from "@/components/layout/user-nav"

export async function SiteHeader() {
    const session = await auth()

    return (
        <header className="sticky top-0 z-50 w-full glass border-b-0 shadow-sm transition-all duration-300">
            <div className="container flex h-14 items-center px-4 md:px-8">
                <MobileNav />
                <div className="mr-4 hidden lg:flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <span className="hidden font-bold text-primary text-xl sm:inline-block">
                            CEUAMI
                        </span>
                    </Link>
                    <MainNav />
                </div>
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <div className="w-full flex-1 md:w-auto md:flex-none">
                    </div>
                    <nav className="flex items-center space-x-2">
                        {session?.user ? (
                            <UserNav user={session.user} />
                        ) : (
                            <Link href="/api/auth/signin">
                                <Button variant="ghost" size="sm">Ingresar</Button>
                            </Link>
                        )}
                        <ModeToggle />
                    </nav>
                </div>
            </div>
        </header>
    )
}
