'use client'

import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { deleteProject } from "@/lib/actions/projects"
import { toast } from "sonner"
import { useState } from "react"
import { Loader2 } from "lucide-react"

export function DeleteProjectButton({ id }: { id: string }) {
    const [isDeleting, setIsDeleting] = useState(false)

    const handleDelete = async () => {
        if (!confirm("¿Estás seguro de eliminar este proyecto?")) return

        setIsDeleting(true)
        const res = await deleteProject(id)
        if (!res.success) {
            toast.error("Error al eliminar")
            setIsDeleting(false)
        } else {
            toast.success("Proyecto eliminado")
            // Router refresh handles UI update via server action revalidatePath
        }
    }

    return (
        <Button variant="ghost" size="icon" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4 text-red-500" />}
        </Button>
    )
}
