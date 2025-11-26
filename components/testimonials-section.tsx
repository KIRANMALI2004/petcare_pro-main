import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    pet: "Golden Retriever - Max",
    image: "/woman-golden-retriever.png",
    rating: 5,
    text: "The breed-specific feeding guide transformed Max's health. He's more energetic and his coat is shinier than ever!",
  },
  {
    name: "Michael Chen",
    pet: "Persian Cat - Luna",
    image: "/man-with-persian-cat.jpg",
    rating: 5,
    text: "Luna used to have grooming issues, but following the Persian-specific care routine has made such a difference.",
  },
  {
    name: "Emily Rodriguez",
    pet: "German Shepherd - Rex",
    image: "/woman-with-german-shepherd.jpg",
    rating: 5,
    text: "The training techniques specifically for German Shepherds helped Rex become the well-behaved companion I always wanted.",
  },
  {
    name: "David Thompson",
    pet: "Maine Coon - Whiskers",
    image: "/man-with-maine-coon-cat.jpg",
    rating: 5,
    text: "Understanding Whiskers' breed-specific needs has strengthened our bond and improved his overall happiness.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">What Pet Parents Say</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            Join thousands of satisfied pet parents who have transformed their pets' lives with our breed-specific
            guidance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-border">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>

                <p className="text-card-foreground text-pretty">"{testimonial.text}"</p>

                <div className="flex items-center space-x-3 pt-4 border-t border-border">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-card-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.pet}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
