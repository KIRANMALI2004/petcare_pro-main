import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ParentNeeds() {
  const parentRequirements = [
    {
      title: "Time Commitment",
      requirements: [
        "2-3 hours daily exercise",
        "1 hour training/mental stimulation",
        "Regular grooming sessions",
        "Consistent leadership",
      ],
    },
    {
      title: "Financial Responsibility",
      requirements: [
        "Premium food ($80-120/month)",
        "Training classes ($200-500)",
        "Vet bills ($800-2000/year)",
        "Exercise equipment and toys",
      ],
    },
    {
      title: "Living Requirements",
      requirements: ["Large yard essential", "Secure fencing (6+ feet)", "Active household", "Space for indoor rest"],
    },
    {
      title: "Essential Skills",
      requirements: [
        "Dog training experience",
        "Leadership and consistency",
        "Understanding of working breeds",
        "Physical fitness for exercise",
      ],
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-4">What German Shepherd Parents Need</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          German Shepherds require experienced, active owners who can provide strong leadership, extensive exercise, and
          consistent training.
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
