import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance">
          Labrador Retriever
          <span className="block text-primary">Complete Care Guide</span>
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto text-pretty">
          Everything you need to know about caring for your friendly Labrador - from high-energy exercise needs to
          training, health management, and building the perfect family companion.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Exercise & Training Guide
          </Button>
          <Button size="lg" variant="outline" className="border-gray-600 text-white hover:bg-gray-800 bg-transparent">
            Health & Nutrition
          </Button>
        </div>
      </div>
    </section>
  )
}
