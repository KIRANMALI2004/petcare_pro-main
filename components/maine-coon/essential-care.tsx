import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function EssentialCare() {
  const careItems = [
    {
      title: "Coat Management",
      description: "Regular grooming to maintain their beautiful long coat and prevent matting.",
      details: ["Brush 3-4 times weekly", "Daily during shedding season", "Professional grooming quarterly"],
    },
    {
      title: "Large Breed Nutrition",
      description: "High-quality food appropriate for their size with controlled portions to prevent obesity.",
      details: ["Large breed cat food", "Portion control important", "Fresh water always available"],
    },
    {
      title: "Environmental Enrichment",
      description: "Sturdy furniture and climbing structures to support their size and playful nature.",
      details: ["Heavy-duty cat trees", "Multiple scratching posts", "Interactive toys and puzzles"],
    },
    {
      title: "Health Monitoring",
      description: "Regular checkups focusing on heart health and joint care for this large breed.",
      details: ["Annual heart screenings", "Weight management", "Joint health monitoring"],
    },
  ]

  return (
    <section className="py-20 px-4 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-4">Essential Maine Coon Care</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Maine Coons are gentle giants that require special attention to their grooming needs and sturdy environment
          suitable for their large size.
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
