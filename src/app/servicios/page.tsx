"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useActionState } from "react"
import { createServiceRequest, type State } from "@/lib/actions/public-requests"

const initialState: State = {
    error: "",
    success: false
}

export default function ServicesPage() {

    const [softwareState, softwareAction, isSoftwarePending] = useActionState(createServiceRequest, initialState)
    const [joinState, joinAction, isJoinPending] = useActionState(createServiceRequest, initialState)

    // Reset forms on success could be handled here with useEffect if we had refs, 
    // but for simplicity we'll just show a success message.

    return (
        <div className="container py-12 px-4 md:px-8 max-w-4xl mx-auto animate-in fade-in duration-500">
            <div className="mb-12 text-center">
                <h1 className="text-4xl font-extrabold tracking-tight text-gradient inline-block mb-3">Servicios y Trámites</h1>
                <p className="text-xl text-muted-foreground">Solicita recursos, software o tu membresía oficial.</p>
            </div>

            <Tabs defaultValue="software" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-8 h-auto p-1 bg-muted/50 rounded-xl">
                    <TabsTrigger value="software" className="text-lg py-3 rounded-lg data-[state=active]:bg-background shadow-none">Instalación de Software</TabsTrigger>
                    <TabsTrigger value="join" className="text-lg py-3 rounded-lg data-[state=active]:bg-background shadow-none">Unirse al Capítulo</TabsTrigger>
                </TabsList>

                <TabsContent value="software">
                    <Card className="glass-card border-0 shadow-lg">
                        <CardHeader>
                            <CardTitle>Solicitud de Software Libre</CardTitle>
                            <CardDescription>
                                Te ayudamos a instalar Linux, compiladores o herramientas de desarrollo.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {softwareState?.success ? (
                                <div className="p-6 bg-green-500/10 text-green-600 rounded-lg text-center">
                                    <h3 className="font-bold text-lg mb-2">¡Solicitud Enviada!</h3>
                                    <p>Nos pondremos en contacto contigo pronto.</p>
                                </div>
                            ) : (
                                <form action={softwareAction} className="space-y-6">
                                    <input type="hidden" name="type" value="SOFTWARE_INSTALL" />

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="guestName">Nombre Completo</Label>
                                            <Input id="guestName" name="guestName" placeholder="Tu nombre" required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="guestEmail">Correo</Label>
                                            <Input id="guestEmail" type="email" name="guestEmail" placeholder="tucorreo@ejemplo.com" required />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="sw-details">Software Deseado y Detalles</Label>
                                        <Input id="sw-details" name="details" placeholder="Ej. Instalar Ubuntu 22.04 LTS junto con Windows" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="model">Modelo de Equipo (Opcional)</Label>
                                        <Input id="model" name="guestMatricula" placeholder="Marca y modelo de tu laptop/PC" />
                                    </div>

                                    {softwareState?.error && (
                                        <p className="text-sm text-red-500">{softwareState.error}</p>
                                    )}

                                    <Button type="submit" className="w-full" disabled={isSoftwarePending}>
                                        {isSoftwarePending ? "Enviando..." : "Enviar Solicitud"}
                                    </Button>
                                </form>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="join">
                    <Card className="glass-card border-0 shadow-lg">
                        <CardHeader>
                            <CardTitle>Solicitud de Ingreso</CardTitle>
                            <CardDescription>
                                Forma parte de la comunidad de Ciencias de la Computación más activa de la UAMI.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {joinState?.success ? (
                                <div className="p-6 bg-green-500/10 text-green-600 rounded-lg text-center">
                                    <h3 className="font-bold text-lg mb-2">¡Bienvenido!</h3>
                                    <p>Revisaremos tu solicitud y te contactaremos.</p>
                                </div>
                            ) : (
                                <form action={joinAction} className="space-y-6">
                                    <input type="hidden" name="type" value="MEMBERSHIP_APPLICATION" />

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="join-name">Nombre Completo</Label>
                                            <Input id="join-name" name="guestName" placeholder="Tu nombre" required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="join-email">Correo Institucional</Label>
                                            <Input id="join-email" type="email" name="guestEmail" placeholder="usuario@azc.uam.mx" required />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="matricula">Matrícula</Label>
                                        <Input id="matricula" name="guestMatricula" placeholder="Tu matrícula UAM (si aplica)" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="reason">¿Por qué quieres unirte?</Label>
                                        <Textarea id="reason" name="details" placeholder="Cuéntanos tus intereses, skills o qué esperas del capítulo..." required />
                                    </div>

                                    {joinState?.error && (
                                        <p className="text-sm text-red-500">{joinState.error}</p>
                                    )}

                                    <Button type="submit" className="w-full" disabled={isJoinPending}>
                                        {isJoinPending ? "Enviando..." : "Enviar Solicitud de Ingreso"}
                                    </Button>
                                </form>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
