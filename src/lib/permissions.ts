import { Role } from "@prisma/client"

export const Permissions = {
    // Who can see the admin dashboard
    CAN_ACCESS_DASHBOARD: [
        Role.ADMIN,
        Role.DEVELOPER,
        Role.PRESIDENT,
        Role.VICE_PRESIDENT,
        Role.CONTENT_EDITOR,
        Role.BOARD_MEMBER
    ],
    // Who can manage other users
    CAN_MANAGE_USERS: [
        Role.ADMIN,
        Role.DEVELOPER,
        Role.PRESIDENT
    ],
    // Who can create/edit content (events, blog posts)
    CAN_MANAGE_CONTENT: [
        Role.ADMIN,
        Role.DEVELOPER,
        Role.PRESIDENT,
        Role.VICE_PRESIDENT,
        Role.CONTENT_EDITOR
    ],
    // Who can verify service requests
    // Who can verify service requests
    CAN_MANAGE_REQUESTS: [
        Role.ADMIN,
        Role.DEVELOPER,
        Role.PRESIDENT,
        Role.VICE_PRESIDENT
    ],
    // Who can access developer tools
    CAN_ACCESS_DEV_TOOLS: [
        Role.DEVELOPER,
        Role.ADMIN
    ]
}

export function hasPermission(userRole: Role | undefined | null, allowedRoles: Role[]) {
    if (!userRole) return false
    return allowedRoles.includes(userRole)
}

export function canAccessDashboard(role: Role | undefined | null) {
    return hasPermission(role, Permissions.CAN_ACCESS_DASHBOARD)
}

export function canAccessDevTools(role: Role | undefined | null) {
    return hasPermission(role, Permissions.CAN_ACCESS_DEV_TOOLS)
}

export function canManageUsers(role: Role | undefined | null) {
    return hasPermission(role, Permissions.CAN_MANAGE_USERS)
}

export function getRoleName(role: Role | undefined | null) {
    switch (role) {
        case Role.ADMIN: return "Administrador"
        case Role.DEVELOPER: return "Desarrollador"
        case Role.PRESIDENT: return "Presidente"
        case Role.VICE_PRESIDENT: return "Vicepresidente"
        case Role.CONTENT_EDITOR: return "Editor de Contenido"
        case Role.BOARD_MEMBER: return "Miembro de la Mesa"
        case Role.TEACHER: return "Maestro"
        case Role.STUDENT: return "Estudiante"
        case Role.MEMBER: return "Miembro"
        case Role.USER: return "Usuario"
        default: return "Usuario"
    }
}
