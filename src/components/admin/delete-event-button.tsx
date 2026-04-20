
"use client"

import { useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { deleteEvent } from "@/lib/actions/admin"

export function DeleteEventButton({ id }: { id: string }) {
    const [isPending, startTransition] = useTransition()

    return (
        <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
            disabled={isPending}
            onClick={() => {
                if (confirm("¿Estás seguro de que quieres eliminar este evento?")) {
                    startTransition(() => {
                        deleteEvent(id)
                    })
                }
            }}
        >
            <Trash2 className="h-4 w-4" />
        </Button>
    )
}
