"use client"

import { useTransition, useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { register } from "@/lib/actions/auth"

export default function RegisterPage() {
    const [isPending, startTransition] = useTransition()
    const [error, setError] = useState<string | null>(null)

    async function handleSubmit(formData: FormData) {
        setError(null)
        startTransition(async () => {
            try {
                const result = await register(undefined, formData)
                if (result) {
                    setError(result)
                }
            } catch (error) {
                setError("Ocurrió un error inesperado al intentar registrarte.")
            }
        })
    }

    return (
        <div className="container flex h-screen w-screen flex-col items-center justify-center">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle className="text-2xl">Crear Cuenta</CardTitle>
                    <CardDescription>
                        Regístrate para participar en el CEUAMI.
                    </CardDescription>
                </CardHeader>
                <form action={handleSubmit}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nombre Completo</Label>
                            <Input id="name" name="name" placeholder="Tu nombre" required disabled={isPending} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Correo Electrónico</Label>
                            <Input id="email" name="email" type="email" placeholder="m@example.com" required disabled={isPending} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Contraseña</Label>
                            <Input id="password" name="password" type="password" required disabled={isPending} minLength={6} />
                        </div>
                        {error && (
                            <p className="text-sm text-red-500 font-medium">{error}</p>
                        )}
                        <Button className="w-full" disabled={isPending}>
                            {isPending ? "Registrando..." : "Registrarse"}
                        </Button>
                    </CardContent>
                </form>
                <CardFooter>
                    <p className="text-sm text-center text-muted-foreground w-full">
                        ¿Ya tienes cuenta? <Link href="/login" className="underline hover:text-primary">Inicia Sesión</Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    )
}
