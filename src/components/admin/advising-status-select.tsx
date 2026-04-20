'use client'

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { updateAdvisingStatus } from "@/lib/actions/advising"
import { useState } from "react"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface AdvisingStatusSelectProps {
    id: string
    currentStatus: string
}

export function AdvisingStatusSelect({ id, currentStatus }: AdvisingStatusSelectProps) {
    const [status, setStatus] = useState(currentStatus)
    const [isLoading, setIsLoading] = useState(false)

    const handleStatusChange = async (newStatus: string) => {
        setIsLoading(true)
        const result = await updateAdvisingStatus(id, newStatus)
        setIsLoading(false)

        if (result.success) {
            setStatus(newStatus)
            toast.success("Estado actualizado")
        } else {
            toast.error(result.error || "Error al actualizar")
            setStatus(currentStatus)
        }
    }

    const getBadgeVariant = (s: string) => {
        if (s === 'COMPLETED' || s === 'APPROVED') return 'default' // maps to primary/black
        if (s === 'CANCELLED') return 'destructive'
        return 'secondary'
    }

    return (
        <div className="flex items-center gap-2">
            <Select value={status} onValueChange={handleStatusChange} disabled={isLoading}>
                <SelectTrigger className="w-[130px] h-8 text-xs">
                    <SelectValue>
                        <div className="flex items-center gap-2">
                            <span className={`h-2 w-2 rounded-full ${status === 'PENDING' ? 'bg-yellow-500' : status === 'APPROVED' ? 'bg-blue-500' : status === 'COMPLETED' ? 'bg-green-500' : 'bg-red-500'}`} />
                            {status}
                        </div>
                    </SelectValue>
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="PENDING">PENDING</SelectItem>
                    <SelectItem value="APPROVED">APPROVED</SelectItem>
                    <SelectItem value="COMPLETED">COMPLETED</SelectItem>
                    <SelectItem value="CANCELLED">CANCELLED</SelectItem>
                </SelectContent>
            </Select>
            {isLoading && <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />}
        </div>
    )
}
