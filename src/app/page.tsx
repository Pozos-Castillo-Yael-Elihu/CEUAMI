import { HeroSection } from "@/components/home/hero-section"
import { FeaturesCarousel } from "@/components/home/features-carousel"

export default function Home() {
  return (
    <main className="flex-1 overflow-hidden">
      <HeroSection />

      <section className="py-20 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="container text-center space-y-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-gradient inline-block">
            Lo que hacemos
          </h2>
          <FeaturesCarousel />
        </div>
      </section>

      {/* Stats Section with dynamic data could go here */}
    </main>
  )
}
