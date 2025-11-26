import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ParentNeeds() {
  const parentRequirements = [
    {
      title: "Time Commitment",
      requirements: [
        "30-45 minutes daily grooming",
        "Regular play sessions",
        "Health monitoring",
        "Litter maintenance",
      ],
    },
    {
      title: "Financial Responsibility",
      requirements: [
        "Premium food ($50-80/month)",
        "Professional grooming ($60-100/month)",
        "Vet bills ($500-1500/year)",
        "Quality grooming tools ($100-200)",
      ],
    },
    {
      title: "Living Requirements",
      requirements: [
        "Indoor-only environment",
        "Climate control essential",
        "Quiet, stress-free home",
        "Multiple comfort areas",
      ],
    },
    {
      title: "Essential Skills",
      requirements: [
        "Daily brushing technique",
        "Face fold cleaning",
        "Recognizing breathing issues",
        "Patience and gentleness",
      ],
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-4">What Persian Cat Parents Need</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Persian cats require dedicated owners who can commit to their high-maintenance grooming needs and provide a
          calm, indoor environment.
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
