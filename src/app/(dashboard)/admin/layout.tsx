
import { Sidebar } from "@/components/admin/sidebar"
import { auth } from "@/auth"

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()
    const userRole = session?.user?.role

    return (
        <div className="flex min-h-screen flex-col md:flex-row">
            <aside className="w-full md:w-64 border-r bg-muted/40 hidden md:block">
                <Sidebar userRole={userRole} />
            </aside>
            {/* Mobile Sidebar visible only on small screens handled by global header or separate mobile menu, 
           for now we keep it simple or user can use the global nav to get here */}
            <div className="md:hidden border-b p-4">
                <Sidebar userRole={userRole} />
            </div>

            <main className="flex-1 p-6 md:p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    )
}
