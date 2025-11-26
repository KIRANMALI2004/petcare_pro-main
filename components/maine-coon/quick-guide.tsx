import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function QuickGuide() {
  const schedules = [
    {
      title: "Daily Tasks",
      tasks: [
        "Fresh food and water",
        "Litter box maintenance",
        "Play session",
        "Quick coat check",
        "Social interaction",
      ],
    },
    {
      title: "Weekly Tasks",
      tasks: ["Thorough brushing (3-4x)", "Nail trimming", "Ear cleaning", "Weight check", "Equipment inspection"],
    },
    {
      title: "Monthly Tasks",
      tasks: [
        "Deep grooming session",
        "Health assessment",
        "Flea/parasite prevention",
        "Dental care",
        "Environment evaluation",
      ],
    },
    {
      title: "Health Monitoring",
      tasks: ["Heart rate/breathing", "Weight management", "Joint mobility", "Coat condition", "Eating habits"],
    },
  ]

  return (
    <section className="py-20 px-4 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-4">Maine Coon Care Schedule</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          A structured approach to maintaining your Maine Coon's health, beautiful coat, and overall well-being.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {schedules.map((schedule, index) => (
            <Card key={index} className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-primary text-lg">{schedule.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {schedule.tasks.map((task, idx) => (
                    <li key={idx} className="text-gray-300 text-sm">
                      • {task}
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
