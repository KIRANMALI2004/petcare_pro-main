import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function QuickGuide() {
  const schedules = [
    {
      title: "Daily Tasks",
      tasks: ["2+ hours exercise", "Training session", "Mental stimulation", "Grooming check", "Quality feeding time"],
    },
    {
      title: "Weekly Tasks",
      tasks: ["Thorough brushing", "Nail trimming", "Ear cleaning", "Advanced training", "Socialization activities"],
    },
    {
      title: "Monthly Tasks",
      tasks: [
        "Health assessment",
        "Weight monitoring",
        "Flea/tick prevention",
        "Equipment check",
        "Training evaluation",
      ],
    },
    {
      title: "Health Monitoring",
      tasks: ["Joint mobility", "Energy levels", "Appetite changes", "Behavioral changes", "Coat condition"],
    },
  ]

  return (
    <section className="py-20 px-4 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-4">German Shepherd Care Schedule</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          A structured approach to meeting your German Shepherd's high exercise, training, and health needs.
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
