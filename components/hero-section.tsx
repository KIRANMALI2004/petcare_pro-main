import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div
                className="flex items-center space-x-2"
                style={{ color: "#14b8a6" }}
              >
                <Star className="h-5 w-5 fill-current" />
                <span className="text-sm font-medium">
                  Trusted by 50,000+ Pet Parents
                </span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground text-balance">
                Expert Care for Your
                <span className="text-accent"> Beloved Pets</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty max-w-lg">
                Get breed-specific guidance for feeding, training, and caring
                for your dogs and cats. Professional advice tailored to your
                pet's unique needs.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/breeds">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                >
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-2 text-white hover:bg-transparent bg-transparent"
                style={{ borderColor: "#14b8a6", color: "#14b8a6" }}
              >
                Learn More
              </Button>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <div
                  className="text-2xl font-bold"
                  style={{ color: "#14b8a6" }}
                >
                  50K+
                </div>
                <div className="text-sm text-muted-foreground">Happy Pets</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">200+</div>
                <div className="text-sm text-muted-foreground">
                  Breed Guides
                </div>
              </div>
              <div className="text-center">
                <div
                  className="text-2xl font-bold"
                  style={{ color: "#14b8a6" }}
                >
                  24/7
                </div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/happy-golden-retriever-and-orange-tabby-cat-sittin.jpg"
                alt="Happy dog and cat together"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
