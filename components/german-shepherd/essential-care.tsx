import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function EssentialCare() {
  const careItems = [
    {
      title: "Intensive Exercise",
      description: "High-energy breed requiring 2+ hours of physical and mental stimulation daily.",
      details: ["2-3 hours daily exercise", "Running, hiking, agility training", "Mental challenges and puzzles"],
    },
    {
      title: "Advanced Training",
      description: "Intelligent breed that needs consistent, structured training and socialization.",
      details: ["Early socialization critical", "Obedience training essential", "Leadership and boundaries"],
    },
    {
      title: "Premium Nutrition",
      description: "Large breed formula with joint support and high-quality protein for active lifestyle.",
      details: ["Large breed puppy/adult food", "Joint supplements", "3-4 cups daily (divided meals)"],
    },
    {
      title: "Health Vigilance",
      description: "Monitor for breed-specific conditions including hip dysplasia and bloat prevention.",
      details: ["Hip/elbow screening", "Bloat prevention measures", "Regular vet checkups"],
    },
  ]

  return (
    <section className="py-20 px-4 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-4">Essential German Shepherd Care</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          German Shepherds are working dogs that require experienced owners who can meet their high exercise and
          training needs.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {careItems.map((item, index) => (
            <Card key={index} className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white text-xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">{item.description}</p>
                <ul className="space-y-2">
                  {item.details.map((detail, idx) => (
                    <li key={idx} className="text-gray-400 text-sm">
                      • {detail}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
