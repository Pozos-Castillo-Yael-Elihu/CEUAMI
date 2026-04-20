
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function MembersPage() {
    return (
        <div className="container py-8 px-4 md:px-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Miembros</h1>
                <p className="text-muted-foreground">Conoce a las personas que hacen posible este capítulo.</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                <Card className="text-center">
                    <CardHeader>
                        <div className="mx-auto mb-4">
                            <Avatar className="h-24 w-24">
                                <AvatarImage src="" />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                        </div>
                        <CardTitle>Nombre Miembro</CardTitle>
                        <CardDescription>Presidente</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Ingeniería en Computación</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
