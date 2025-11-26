import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ParentNeeds() {
  const parentRequirements = [
    {
      category: "Time Commitment",
      items: [
        "3-4 hours daily for exercise, training, and bonding",
        "Consistent feeding schedule (2-3 times daily)",
        "Regular grooming sessions (30 minutes daily)",
        "Training and socialization time",
      ],
    },
    {
      category: "Financial Responsibility",
      items: [
        "Initial costs: $1,500-$3,000 (puppy, supplies, initial vet)",
        "Monthly expenses: $100-$200 (food, treats, basic care)",
        "Annual vet costs: $500-$1,500",
        "Emergency fund: $2,000-$5,000 for unexpected health issues",
      ],
    },
    {
      category: "Living Requirements",
      items: [
        "Secure yard or access to safe exercise areas",
        "Climate-controlled environment",
        "Space for large dog bed, toys, and supplies",
        "Pet-proofed home environment",
      ],
    },
    {
      category: "Owner Skills & Knowledge",
      items: [
        "Basic dog training techniques",
        "Understanding of canine body language",
        "Knowledge of breed-specific health issues",
        "Commitment to 10-12 year lifespan",
      ],
    },
  ]

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">What Golden Retriever Parents Need</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Essential requirements and responsibilities for successful golden retriever ownership
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {parentRequirements.map((requirement, index) => (
            <Card key={index} className="bg-card">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">{requirement.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {requirement.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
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
