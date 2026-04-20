'use client'

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Role } from "@prisma/client"
import { updateUserRole } from "@/lib/actions/users"
import { useState } from "react"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"

interface UserRoleSelectProps {
    userId: string
    currentRole: Role
    currentUserRole: Role // To check if they can manage this user (e.g. avoid demoting themselves or higher roles if we wanted strict logic, but permissions handle basic access)
}

export function UserRoleSelect({ userId, currentRole }: UserRoleSelectProps) {
    const [role, setRole] = useState<Role>(currentRole)
    const [isLoading, setIsLoading] = useState(false)

    const handleRoleChange = async (newRole: Role) => {
        setIsLoading(true)
        const result = await updateUserRole(userId, newRole)
        setIsLoading(false)

        if (result.success) {
            setRole(newRole)
            toast.success("Rol actualizado correctamente")
        } else {
            toast.error(result.error || "Error al actualizar rol")
            // Revert optimization would need more state or just stay as is (select stays on new value visually if we don't control it fully, but we are)
            setRole(currentRole)
        }
    }

    return (
        <div className="flex items-center gap-2">
            <Select value={role} onValueChange={(val) => handleRoleChange(val as Role)} disabled={isLoading}>
                <SelectTrigger className="w-[140px] h-8 text-xs">
                    <SelectValue placeholder="Rol" />
                </SelectTrigger>
                <SelectContent>
                    {Object.values(Role).map((r) => (
                        <SelectItem key={r} value={r} className="text-xs">
                            {r}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            {isLoading && <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />}
        </div>
    )
}
