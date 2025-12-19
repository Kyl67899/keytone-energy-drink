"use client"
import { ProductInfo } from "@/components/product-info"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Ingredients } from "@/components/ingredients"
import { EnergyCan3D } from "@/components/energy-can-3d"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />

      <section className="relative min-h-screen flex items-center justify-center py-20 px-4">
        <div className="absolute inset-0 bg-linear-to-b from-background via-secondary/30 to-background" />

        <div className="relative z-10 w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <EnergyCan3D />
          <ProductInfo />
        </div>
      </section>

      <Features />
      <Ingredients />
      <Footer />
    </main>
  )
}
