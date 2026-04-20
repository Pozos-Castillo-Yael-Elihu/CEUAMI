
import { EventForm } from "@/components/admin/event-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"

export default async function EditEventPage({ params }: { params: { id: string } }) {
    const event = await prisma.event.findUnique({
        where: { id: params.id }
    })

    if (!event) {
        notFound()
    }

    // Ensure capacity is a number or null (it should be from Prisma, but safety check)
    // Ensure location andimageUrl are strings or null.

    return (
        <div className="max-w-4xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Editar Evento</CardTitle>
                    <CardDescription>Modifica los detalles del evento.</CardDescription>
                </CardHeader>
                <CardContent>
                    <EventForm initialData={event} />
                </CardContent>
            </Card>
        </div>
    )
}
