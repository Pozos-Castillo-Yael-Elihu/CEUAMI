
"use client"


import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { updateEvent, createEvent, type EventState } from "@/lib/actions/events"
import { useFormState } from "react-dom"

interface EventFormProps {
    initialData?: {
        id: string
        title: string
        description: string
        date: Date
        location: string | null
        type: string
        capacity: number | null
        imageUrl: string | null
        isVirtual: boolean
    }
}

export function EventForm({ initialData }: EventFormProps) {
    const initialState: EventState = { message: "", errors: {} }
    const [state, formAction] = useFormState(
        initialData ? updateEvent.bind(null, initialData.id) : createEvent,
        initialState
    )

    // Helper to format date for datetime-local input (YYYY-MM-DDThh:mm)
    const formatDate = (date: Date) => {
        const d = new Date(date)
        d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
        return d.toISOString().slice(0, 16)
    }

    return (
        <form action={formAction} className="space-y-8">
            <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="title">Título</Label>
                    <Input
                        id="title"
                        name="title"
                        placeholder="Ej. Taller de Python"
                        required
                        defaultValue={initialData?.title}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="type">Tipo de Evento</Label>
                    <Select name="type" required defaultValue={initialData?.type || "WORKSHOP"}>
                        <SelectTrigger>
                            <SelectValue placeholder="Selecciona el tipo" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="WORKSHOP">Taller</SelectItem>
                            <SelectItem value="TALK">Ponencia</SelectItem>
                            <SelectItem value="MEETUP">Reunión Social</SelectItem>
                            <SelectItem value="HACKATHON">Hackathon</SelectItem>
                            <SelectItem value="OTHER">Otro</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="date">Fecha y Hora</Label>
                    <Input
                        id="date"
                        name="date"
                        type="datetime-local"
                        required
                        defaultValue={initialData?.date ? formatDate(initialData.date) : ""}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="capacity">Capacidad (Opcional)</Label>
                    <Input
                        id="capacity"
                        name="capacity"
                        type="number"
                        placeholder="Ej. 30"
                        defaultValue={initialData?.capacity || ""}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="imageUrl">URL de Imagen (Opcional)</Label>
                    <Input
                        id="imageUrl"
                        name="imageUrl"
                        placeholder="https://..."
                        defaultValue={initialData?.imageUrl || ""}
                    />
                </div>
                <div className="flex items-center space-x-2 pt-8">
                    <input
                        type="checkbox"
                        id="isVirtual"
                        name="isVirtual"
                        className="h-4 w-4 rounded border-gray-300"
                        defaultChecked={initialData?.isVirtual}
                    />
                    <Label htmlFor="isVirtual">¿Es Virtual?</Label>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="location">Ubicación / Link</Label>
                <Input
                    id="location"
                    name="location"
                    placeholder="Ej. Sala de computo 1 o Enlace de Zoom"
                    defaultValue={initialData?.location || ""}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                    id="description"
                    name="description"
                    placeholder="Detalles del evento..."
                    required
                    className="min-h-[150px]"
                    defaultValue={initialData?.description}
                />
            </div>

            <div className="flex justify-end gap-4">
                <Button variant="outline" type="button" onClick={() => window.history.back()}>Cancelar</Button>
                <Button type="submit">
                    {initialData ? "Actualizar Evento" : "Crear Evento"}
                </Button>
            </div>
        </form>
    )
}
