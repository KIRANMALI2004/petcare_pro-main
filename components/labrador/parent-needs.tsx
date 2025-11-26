import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ParentNeeds() {
  const parentRequirements = [
    {
      title: "Time Commitment",
      requirements: [
        "1-2 hours daily exercise",
        "30 minutes training/play",
        "Regular grooming sessions",
        "Family interaction time",
      ],
    },
    {
      title: "Financial Responsibility",
      requirements: [
        "Quality food ($60-100/month)",
        "Training classes ($150-400)",
        "Vet bills ($600-1500/year)",
        "Exercise equipment and toys",
      ],
    },
    {
      title: "Living Requirements",
      requirements: [
        "Yard space preferred",
        "Active household",
        "Swimming access ideal",
        "Family-friendly environment",
      ],
    },
    {
      title: "Essential Skills",
      requirements: [
        "Basic dog training knowledge",
        "Understanding of retriever breeds",
        "Patience with high energy",
        "Commitment to exercise routine",
      ],
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-4">What Labrador Parents Need</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Labradors require active families who can provide consistent exercise, training, and the attention these
          social dogs crave.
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
