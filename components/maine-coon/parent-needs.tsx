import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ParentNeeds() {
  const parentRequirements = [
    {
      title: "Time Commitment",
      requirements: [
        "30 minutes grooming 3-4x weekly",
        "Daily play sessions",
        "Regular health monitoring",
        "Social interaction time",
      ],
    },
    {
      title: "Financial Responsibility",
      requirements: [
        "Premium food ($60-90/month)",
        "Professional grooming ($80-120/session)",
        "Vet bills ($600-1200/year)",
        "Sturdy furniture and equipment",
      ],
    },
    {
      title: "Living Requirements",
      requirements: [
        "Space for large cat",
        "Sturdy furniture essential",
        "Multiple levels/climbing areas",
        "Room for exercise and play",
      ],
    },
    {
      title: "Essential Skills",
      requirements: [
        "Long-hair grooming techniques",
        "Understanding large breed needs",
        "Patience with gentle giants",
        "Weight management knowledge",
      ],
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-4">What Maine Coon Parents Need</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Maine Coons require owners who can handle their grooming needs and provide appropriate space and equipment for
          their large size.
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
