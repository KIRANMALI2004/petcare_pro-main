import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function QuickGuide() {
  const schedules = [
    {
      title: "Daily Tasks",
      tasks: ["1-2 hours exercise", "Training session", "Measured feeding", "Grooming check", "Family playtime"],
    },
    {
      title: "Weekly Tasks",
      tasks: ["Thorough brushing", "Nail trimming", "Ear cleaning", "Weight check", "Swimming if possible"],
    },
    {
      title: "Monthly Tasks",
      tasks: ["Health assessment", "Flea/tick prevention", "Dental care", "Training evaluation", "Equipment check"],
    },
    {
      title: "Health Monitoring",
      tasks: ["Weight management", "Joint mobility", "Energy levels", "Appetite control", "Coat condition"],
    },
  ]

  return (
    <section className="py-20 px-4 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-4">Labrador Care Schedule</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          A structured approach to keeping your Labrador healthy, well-exercised, and happy as a family companion.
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
