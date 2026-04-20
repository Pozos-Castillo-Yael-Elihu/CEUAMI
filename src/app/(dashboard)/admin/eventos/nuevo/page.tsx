
import { EventForm } from "@/components/admin/event-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function NewEventPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Crear Nuevo Evento</CardTitle>
                    <CardDescription>Completa el formulario para publicar un nuevo evento o taller.</CardDescription>
                </CardHeader>
                <CardContent>
                    <EventForm />
                </CardContent>
            </Card>
        </div>
    )
}
