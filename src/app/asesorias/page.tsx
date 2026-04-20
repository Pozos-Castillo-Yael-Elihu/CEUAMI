"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useActionState } from "react"
import { createAdvisingRequest, type State } from "@/lib/actions/public-requests"

const initialState: State = {
    error: "",
    success: false
}

export default function AdvisingPage() {
    const [state, formAction, isPending] = useActionState(createAdvisingRequest, initialState)

    return (
        <div className="container py-12 px-4 md:px-8 animate-in fade-in duration-500">
            <div className="mx-auto max-w-2xl">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold tracking-tight text-gradient mb-3">Agenda una Asesoría</h1>
                    <p className="text-muted-foreground">¿Tienes dudas con alguna materia? Nuestros mentores te ayudan.</p>
                </div>

                <Card className="glass-card border-0 shadow-lg">
                    <CardHeader>
                        <CardTitle>Solicitud de Mentoría</CardTitle>
                        <CardDescription>Llena el formulario y un miembro experto del capítulo te contactará.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {state?.success ? (
                            <div className="p-8 text-center space-y-4">
                                <div className="text-5xl">🎓</div>
                                <h3 className="text-2xl font-bold text-green-600">¡Solicitud Recibida!</h3>
                                <p className="text-muted-foreground">
                                    Hemos registrado tu petición. Pronto te asignaremos un mentor.
                                </p>
                                <Button variant="outline" onClick={() => window.location.reload()}>Nueva Solicitud</Button>
                            </div>
                        ) : (
                            <form action={formAction} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Nombre Completo</Label>
                                        <Input id="name" name="name" placeholder="Tu nombre" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Correo Institucional</Label>
                                        <Input id="email" name="email" type="email" placeholder="usuario@azc.uam.mx" required />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="topic">Tema / Materia</Label>
                                    <Input id="topic" name="topic" placeholder="Ej. Estructuras de Datos, Cálculo, Java..." required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="details">Detalles Específicos</Label>
                                    <Textarea
                                        id="details"
                                        name="description"
                                        placeholder="Describe brevemente tu duda o qué temas necesitas repasar..."
                                        required
                                        className="min-h-[100px]"
                                    />
                                </div>

                                {state?.error && (
                                    <p className="text-sm text-red-500 font-medium">{state.error}</p>
                                )}

                                <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-md" disabled={isPending}>
                                    {isPending ? "Enviando..." : "Enviar Solicitud"}
                                </Button>
                            </form>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
