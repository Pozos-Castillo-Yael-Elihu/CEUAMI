
"use client"

import { Button } from "@/components/ui/button"
import { Check, X } from "lucide-react"
import { useTransition } from "react"
import { updateRequestStatus } from "@/lib/actions/requests"

export function RequestActions({ id }: { id: string }) {
    const [isPending, startTransition] = useTransition()

    const handleUpdate = (status: "APPROVED" | "REJECTED") => {
        startTransition(async () => {
            await updateRequestStatus(id, status)
        })
    }

    return (
        <div className="flex justify-end gap-2">
            <Button
                variant="outline"
                size="sm"
                className="text-green-600 hover:text-green-700 hover:bg-green-50"
                disabled={isPending}
                onClick={() => handleUpdate("APPROVED")}
            >
                <Check className="mr-1 h-3 w-3" /> Aprobar
            </Button>
            <Button
                variant="outline"
                size="sm"
                className="text-red-500 hover:text-red-600 hover:bg-red-50"
                disabled={isPending}
                onClick={() => handleUpdate("REJECTED")}
            >
                <X className="mr-1 h-3 w-3" /> Rechazar
            </Button>
        </div>
    )
}
