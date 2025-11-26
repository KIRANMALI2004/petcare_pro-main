import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function EssentialCare() {
  const careItems = [
    {
      title: "High-Energy Exercise",
      description: "Labs need substantial daily exercise including swimming, fetching, and running activities.",
      details: ["1-2 hours daily exercise", "Swimming opportunities ideal", "Fetch and retrieval games"],
    },
    {
      title: "Consistent Training",
      description: "Intelligent and eager to please, Labs respond well to positive reinforcement training.",
      details: ["Early socialization important", "Positive reinforcement methods", "Consistent daily training"],
    },
    {
      title: "Weight Management",
      description: "Labs are prone to overeating and obesity, requiring careful portion control and quality food.",
      details: ["Measured portions essential", "High-quality dog food", "Avoid overfeeding treats"],
    },
    {
      title: "Health Monitoring",
      description: "Regular checkups focusing on joint health, eye conditions, and weight management.",
      details: ["Hip/elbow screening", "Eye examinations", "Weight monitoring"],
    },
  ]

  return (
    <section className="py-20 px-4 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-4">Essential Labrador Care</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Labradors are active, friendly dogs that make excellent family pets when their exercise and training needs are
          properly met.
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
