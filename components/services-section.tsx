import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Utensils, GraduationCap, Heart, ArrowRight } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Utensils,
    title: "Feeding",
    description: "Nutritional guidance tailored to your pet's breed, age, and health needs.",
    features: [
      "Breed-specific diet plans",
      "Portion control guidance",
      "Supplement recommendations",
      "Special dietary needs",
    ],
    image: "/pet-food-bowls-with-healthy-dog-and-cat-food.jpg",
    accentColor: "teal",
  },
  {
    icon: GraduationCap,
    title: "Training",
    description: "Professional training techniques adapted to your pet's breed characteristics.",
    features: ["Basic obedience training", "Breed-specific behaviors", "Socialization tips", "Problem solving"],
    image: "/dog-training-session-with-treats-and-positive-rein.jpg",
    accentColor: "purple",
  },
  {
    icon: Heart,
    title: "Caring",
    description: "Comprehensive health and wellness care for your beloved companions.",
    features: ["Health monitoring", "Grooming schedules", "Exercise routines", "Preventive care"],
    image: "/veterinarian-examining-a-happy-dog-with-stethoscop.jpg",
    accentColor: "teal",
  },
]

export function ServicesSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">Complete Pet Care Solutions</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            From nutrition to training to health care, we provide comprehensive guidance for every aspect of your pet's
            well-being.
          </p>
        </div>

        <div className="space-y-16">
          {services.map((service, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
            >
              <div className={`space-y-6 ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                <div className="flex items-center space-x-3">
                  <div
                    className="p-3 rounded-lg"
                    style={{
                      backgroundColor: service.accentColor === "teal" ? "#14b8a6" : "#8b5cf6",
                    }}
                  >
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-foreground">{service.title}</h3>
                </div>

                <p className="text-lg text-muted-foreground text-pretty">{service.description}</p>

                <div className="grid sm:grid-cols-2 gap-3">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{
                          backgroundColor: service.accentColor === "teal" ? "#14b8a6" : "#8b5cf6",
                        }}
                      />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                  <Link href={service.title}>
                  <Button
                  
                  className="text-white hover:opacity-90"
                  style={{
                    backgroundColor: service.accentColor === "teal" ? "#14b8a6" : "#8b5cf6",
                  
                  }}
                >
                  Learn More About {service.title}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                  </Link>
                
              </div>

              <div className={`${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                <Card className="overflow-hidden bg-card border-border">
                  <CardContent className="p-0">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      className="w-full h-80 object-cover"
                    />
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
