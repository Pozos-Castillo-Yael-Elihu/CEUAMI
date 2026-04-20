
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DashboardPage() {
    return (
        <div className="container py-8 px-4 md:px-8">
            <h1 className="text-3xl font-bold tracking-tight mb-8">Panel de Administración</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Miembros</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">0</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Eventos Activos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">0</div>
                    </CardContent>
                </Card>
            </div>

            <div className="mt-8 p-4 border rounded-lg bg-slate-50 dark:bg-slate-900 border-dashed border-slate-300 dark:border-slate-700 text-center text-muted-foreground">
                El panel de administración estará disponible una vez se configure la base de datos.
            </div>
        </div>
    )
}
