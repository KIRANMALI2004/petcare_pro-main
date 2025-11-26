import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/golden-retriever-in-nature.jpg"
          alt="Beautiful golden retriever in a sunny meadow"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background/95" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="mb-6">
          <span className="text-primary font-semibold text-lg">Essential Care Guide</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">
          Golden Retriever
          <span className="text-primary block">Care Essentials</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
          Complete guide for golden retriever care and owner responsibilities.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" className="text-lg px-8 py-6">
            View Guide
          </Button>
          <div className="text-muted-foreground">
            <span className="text-sm">Comprehensive Care Guide</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-primary mb-2">10-12</div>
            <div className="text-muted-foreground">Years Lifespan</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">55-75</div>
            <div className="text-muted-foreground">Pounds Weight</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">2+ Hours</div>
            <div className="text-muted-foreground">Daily Exercise</div>
          </div>
        </div>
      </div>
    </section>
  )
}
