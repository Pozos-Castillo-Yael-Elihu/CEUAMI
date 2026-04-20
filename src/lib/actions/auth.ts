
'use server'

import { signIn } from "@/auth"
import { AuthError } from "next-auth"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"

const RegisterSchema = z.object({
    name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
    email: z.string().email("Correo inválido"),
    password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
})

export async function register(prevState: string | undefined, formData: FormData) {
    try {
        const validatedFields = RegisterSchema.safeParse({
            name: formData.get("name"),
            email: formData.get("email"),
            password: formData.get("password"),
        })

        if (!validatedFields.success) {
            return "Datos inválidos. Verifica los campos."
        }

        const { name, email, password } = validatedFields.data

        const existingUser = await prisma.user.findUnique({
            where: { email },
        })

        if (existingUser) {
            return "El correo ya está registrado."
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: "USER", // Default role
            },
        })

        // We can't use redirect inside a try-catch block for server actions sometimes if we want to return strings on error,
        // but let's try. If it throws NEXT_REDIRECT, we catch it.
    } catch (error) {
        // Handle Next.js redirect which is thrown as an error
        if (typeof error === 'object' && error !== null && 'digest' in error && (error as any).digest?.startsWith('NEXT_REDIRECT')) {
            throw error;
        }
        console.error("Registration error:", error)
        return "Error al crear el usuario."
    }

    redirect("/login?registered=true")
}

export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    try {
        await signIn('credentials', formData, { redirectTo: "/" })
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case 'CredentialsSignin':
                    return 'Credenciales inválidas.'
                default:
                    return 'Algo salió mal.'
            }
        }
        throw error
    }
}

export async function googleAuthenticate() {
    try {
        await signIn("google")
    } catch (error) {
        if (error instanceof AuthError) {
            return "Google Login Failed"
        }
        throw error
    }
}
