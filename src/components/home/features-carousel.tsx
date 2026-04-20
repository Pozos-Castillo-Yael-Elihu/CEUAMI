
"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"
import { Card, CardContent } from "@/components/ui/card"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { Gamepad2, Laptop, GraduationCap } from "lucide-react"

export function FeaturesCarousel() {
    const plugin = React.useRef(
        Autoplay({ delay: 4000, stopOnInteraction: true })
    )

    const features = [
        {
            title: "Talleres Prácticos",
            description: "Aprende tecnologías modernas como React, Python, IA y Ciberseguridad.",
            icon: <Laptop className="h-12 w-12 text-blue-500 mb-4" />,
            bg: "bg-blue-500/10",
        },
        {
            title: "Desarrollo de Juegos",
            description: "Participa en Game Jams y publica tus propios videojuegos en nuestra plataforma.",
            icon: <Gamepad2 className="h-12 w-12 text-purple-500 mb-4" />,
            bg: "bg-purple-500/10",
        },
        {
            title: "Asesorías Académicas",
            description: "Recibe mentoría de estudiantes avanzados en materias difíciles.",
            icon: <GraduationCap className="h-12 w-12 text-green-500 mb-4" />,
            bg: "bg-green-500/10",
        },
    ]

    return (
        <Carousel
            plugins={[plugin.current]}
            className="w-full max-w-4xl mx-auto"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
        >
            <CarouselContent>
                {features.map((feature, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 p-4">
                        <div className="p-1">
                            <Card className="border-0 shadow-none bg-transparent">
                                <CardContent className={`flex flex-col items-center text-center p-8 rounded-2xl border border-border/50 ${feature.bg} backdrop-blur-sm hover:scale-105 transition-transform duration-300 h-[300px] justify-center`}>
                                    {feature.icon}
                                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                    <p className="text-muted-foreground">{feature.description}</p>
                                </CardContent>
                            </Card>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
        </Carousel>
    )
}
