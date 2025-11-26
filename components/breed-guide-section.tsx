import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const breeds = [
  {
    name: "Golden Retriever",
    type: "Dog",
    image: "/golden.jpg",
    description: "Friendly, intelligent, and devoted. Perfect family companions.",
    traits: ["High Energy", "Family Friendly", "Easy Training"],
  },
  {
    name: "Persian Cat",
    type: "Cat",
    image: "/persian-cat-portrait-fluffy.jpg",
    description: "Gentle, quiet, and sweet-natured with luxurious long fur.",
    traits: ["Low Energy", "Indoor Cat", "Regular Grooming"],
  },
  {
    name: "German Shepherd",
    type: "Dog",
    image: "/german-shepherd-portrait.jpg",
    description: "Confident, courageous, and smart working dogs.",
    traits: ["High Energy", "Protective", "Needs Exercise"],
  },
  {
    name: "Maine Coon",
    type: "Cat",
    image: "/maine-coon-cat-portrait-large.jpg",
    description: "Large, sociable cats with tufted ears and bushy tails.",
    traits: ["Medium Energy", "Social", "Cold Hardy"],
  },
  {
    name: "Labrador",
    type: "Dog",
    image: "/lab.jpg",
    description: "Outgoing, active, and loyal companions for the whole family.",
    traits: ["High Energy", "Water Loving", "Food Motivated"],
  },
  {
    name: "British Shorthair",
    type: "Cat",
    image: "/british-shorthair-cat-portrait-gray.jpg",
    description: "Easy-going, placid, and good-natured indoor companions.",
    traits: ["Low Energy", "Independent", "Low Maintenance"],
  },
]

export function BreedGuideSection() {
  return (
    <section id="breeds" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">Breed-Specific Guidance</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            Every breed is unique. Get tailored advice for your pet's specific needs, from feeding requirements to
            exercise routines and health considerations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {breeds.map((breed, index) => (
            <Card key={index} className="group hover:scale-105 transition-transform duration-300 bg-card border-border">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={breed.image || "/placeholder.svg"}
                    alt={breed.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {breed.type}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-card-foreground">{breed.name}</h3>
                  <p className="text-muted-foreground text-pretty">{breed.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {breed.traits.map((trait, traitIndex) => (
                      <span
                        key={traitIndex}
                        className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                  <Link href={`/guide/${breed.name.toLowerCase().split(' ')[0]}`}>
                  <Button
                    variant="ghost"
                    className="w-full justify-between text-accent hover:text-accent-foreground hover:bg-accent"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
