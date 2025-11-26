import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function EssentialCare() {
  const careItems = [
    {
      title: "Daily Feeding",
      description: "2-3 cups high-quality food, divided into meals",
      badge: "Essential",
    },
    {
      title: "Exercise",
      description: "1-2 hours daily - walks, fetch, swimming",
      badge: "Daily",
    },
    {
      title: "Grooming",
      description: "Daily brushing, weekly nail trim, monthly bath",
      badge: "Regular",
    },
    {
      title: "Health Care",
      description: "Annual vet visits, vaccinations, dental care",
      badge: "Important",
    },
    {
      title: "Training",
      description: "Basic commands, socialization, positive reinforcement",
      badge: "Ongoing",
    },
    {
      title: "Mental Stimulation",
      description: "Puzzle toys, interactive games, new experiences",
      badge: "Daily",
    },
  ]

  return (
    <section className="py-20 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Essential Care Requirements</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            The core needs every golden retriever owner must provide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {careItems.map((item, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow bg-background">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{item.badge}</Badge>
                </div>
                <CardTitle className="text-xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
