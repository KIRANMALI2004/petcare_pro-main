import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function EssentialCare() {
  const careItems = [
    {
      title: "Low-Maintenance Grooming",
      description: "Their dense coat requires regular but simple brushing to remove loose hair and maintain health.",
      details: ["Weekly brushing sufficient", "Daily during shedding seasons", "Minimal bathing needed"],
    },
    {
      title: "Weight Management",
      description: "British Shorthairs are prone to obesity and require careful portion control and quality nutrition.",
      details: ["Measured portions essential", "High-quality cat food", "Monitor weight regularly"],
    },
    {
      title: "Calm Environment",
      description: "These cats prefer quiet, stable environments with predictable routines and minimal stress.",
      details: ["Consistent daily routine", "Quiet household preferred", "Gradual changes to environment"],
    },
    {
      title: "Health Monitoring",
      description: "Watch for breed-specific conditions including heart disease and joint issues as they age.",
      details: ["Regular heart checkups", "Weight monitoring", "Joint health awareness"],
    },
  ]

  return (
    <section className="py-20 px-4 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-4">Essential British Shorthair Care</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          British Shorthairs are calm, independent cats that make excellent companions for those who appreciate their
          dignified, low-maintenance nature.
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
