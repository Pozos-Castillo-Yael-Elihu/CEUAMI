
"use client"

import { useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { deletePost } from "@/lib/actions/admin"

export function DeletePostButton({ id }: { id: string }) {
    const [isPending, startTransition] = useTransition()

    return (
        <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
            disabled={isPending}
            onClick={() => {
                if (confirm("¿Estás seguro de que quieres eliminar esta publicación?")) {
                    startTransition(() => {
                        deletePost(id)
                    })
                }
            }}
        >
            <Trash2 className="h-4 w-4" />
        </Button>
    )
}
