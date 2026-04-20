
"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Terminal } from "lucide-react"

export function HeroSection() {
    return (
        <section className="relative overflow-hidden py-24 md:py-32 lg:py-40">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />

            <div className="container px-4 md:px-6 relative z-10">
                <div className="flex flex-col items-center gap-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                            <Terminal className="mr-2 h-4 w-4" />
                            Comunidad de Ciencias de la Computación
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
                    >
                        Innovación, Código y <br />
                        <span className="text-gradient">Futuro Digital</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8"
                    >
                        Únete al CEUAMI para aprender, crear y conectar. Talleres avanzados, hackathons, desarrollo de videojuegos y networking profesional.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex gap-4 flex-col sm:flex-row"
                    >
                        <Link href="/register">
                            <Button size="lg" className="h-12 px-8 text-base rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
                                Unirse al Capítulo
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                        <Link href="/eventos">
                            <Button size="lg" variant="outline" className="h-12 px-8 text-base rounded-full border-primary/20 hover:bg-primary/5">
                                Explorar Eventos
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 -z-20 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
        </section>
    )
}
