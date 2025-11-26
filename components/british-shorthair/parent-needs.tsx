import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ParentNeeds() {
  const parentRequirements = [
    {
      title: "Time Commitment",
      requirements: [
        "Weekly grooming sessions",
        "Daily feeding routine",
        "Regular health monitoring",
        "Moderate play time",
      ],
    },
    {
      title: "Financial Responsibility",
      requirements: [
        "Quality food ($40-70/month)",
        "Annual vet visits ($300-800/year)",
        "Basic grooming supplies",
        "Pet insurance recommended",
      ],
    },
    {
      title: "Living Requirements",
      requirements: [
        "Indoor environment preferred",
        "Quiet, stable household",
        "Comfortable resting areas",
        "Moderate space needs",
      ],
    },
    {
      title: "Essential Skills",
      requirements: [
        "Understanding of independent cats",
        "Weight management knowledge",
        "Patience with reserved personality",
        "Routine maintenance skills",
      ],
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-4">What British Shorthair Parents Need</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          British Shorthairs are ideal for owners who appreciate independent, low-maintenance cats with calm
          temperaments and predictable needs.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {parentRequirements.map((category, index) => (
            <Card key={index} className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-primary text-xl">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {category.requirements.map((req, idx) => (
                    <li key={idx} className="text-gray-300 flex items-start">
                      <span className="text-primary mr-2">•</span>
                      {req}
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
