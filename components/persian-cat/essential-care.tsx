import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function EssentialCare() {
  const careItems = [
    {
      title: "Daily Grooming",
      description: "Brush coat daily to prevent matting, clean face folds, and maintain their luxurious fur.",
      details: ["15-20 minutes daily brushing", "Face cleaning with damp cloth", "Eye area maintenance"],
    },
    {
      title: "Indoor Environment",
      description: "Create a safe, comfortable indoor space with proper temperature control and enrichment.",
      details: ["Climate-controlled environment", "Multiple scratching posts", "Quiet resting areas"],
    },
    {
      title: "Specialized Diet",
      description: "High-quality food designed for long-haired breeds with proper nutrition balance.",
      details: ["Premium cat food", "Hairball control formula", "Fresh water daily"],
    },
    {
      title: "Health Monitoring",
      description: "Regular vet checkups and monitoring for breed-specific health issues.",
      details: ["Bi-annual vet visits", "Respiratory monitoring", "Eye and kidney health checks"],
    },
  ]

  return (
    <section className="py-20 px-4 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-4">Essential Persian Cat Care</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Persian cats require specialized care due to their unique physical characteristics and gentle temperament.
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
