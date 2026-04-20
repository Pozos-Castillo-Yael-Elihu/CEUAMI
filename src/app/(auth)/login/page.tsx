'use client'

import { useTransition, useState, Suspense } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { authenticate, googleAuthenticate } from '@/lib/actions/auth'
import { useRouter, useSearchParams } from 'next/navigation'

function LoginForm() {
    const [isPending, startTransition] = useTransition()
    const [error, setError] = useState<string | null>(null)
    const router = useRouter()

    // Check for registration success param
    const searchParams = useSearchParams()
    const registered = searchParams.get("registered") === "true"

    async function handleSubmit(formData: FormData) {
        setError(null)
        startTransition(async () => {
            try {
                const result = await authenticate(undefined, formData)
                if (result) {
                    setError(result)
                }
            } catch (e: any) {
                console.error("Login Error:", e)
                if (e.message === "NEXT_REDIRECT" || e.message?.includes("NEXT_REDIRECT")) {
                    return // Ignore redirect error as it's actually a success
                }
                setError(e.message || "Ocurrió un error inesperado")
            }
        })
    }

    const handleGoogleLogin = () => {
        startTransition(() => {
            googleAuthenticate()
        })
    }

    return (
        <Card className="w-full max-w-sm">
            <CardHeader>
                <CardTitle className="text-2xl">Iniciar Sesión</CardTitle>
                <CardDescription>
                    Ingresa tus credenciales para acceder al sistema.
                </CardDescription>
            </CardHeader>
            <form action={handleSubmit}>
                <CardContent className="space-y-4">
                    {registered && (
                        <div className="bg-green-500/15 p-3 rounded-md flex items-center gap-x-2 text-sm text-green-600 mb-4">
                            <span>¡Cuenta creada con éxito! Por favor inicia sesión.</span>
                        </div>
                    )}
                    <div className="space-y-2">
                        <Label htmlFor="email">Correo Electrónico</Label>
                        <Input id="email" name="email" type="email" placeholder="m@example.com" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Contraseña</Label>
                        <Input id="password" name="password" type="password" required />
                    </div>
                    {error && (
                        <p className="text-sm text-red-500 font-medium">{error}</p>
                    )}
                    <Button className="w-full" disabled={isPending}>
                        {isPending ? "Ingresando..." : "Ingresar"}
                    </Button>
                </CardContent>
            </form>

            <div className="px-6">
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-background px-2 text-muted-foreground">
                            O continúa con
                        </span>
                    </div>
                </div>

                <form action={handleGoogleLogin} className="mt-4">
                    <Button variant="outline" type="submit" className="w-full" disabled={isPending}>
                        <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                            <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
                        </svg>
                        Google
                    </Button>
                </form>
            </div>

            <CardFooter>
                <p className="text-sm text-center text-muted-foreground w-full">
                    ¿No tienes cuenta? <Link href="/register" className="underline hover:text-primary">Regístrate</Link>
                </p>
            </CardFooter>
        </Card>
    )
}

export default function LoginPage() {
    return (
        <div className="container flex h-screen w-screen flex-col items-center justify-center">
            <Suspense fallback={<div className="text-center">Cargando formulario...</div>}>
                <LoginForm />
            </Suspense>
        </div>
    )
}
