import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function QuickGuide() {
  const schedules = [
    {
      title: "Daily Tasks",
      items: ["Feed 2-3 meals", "1-2 hours exercise", "Brush coat", "Mental stimulation"],
    },
    {
      title: "Weekly Tasks",
      items: ["Trim nails", "Clean ears", "Brush teeth", "Deep grooming"],
    },
    {
      title: "Health Watch",
      items: ["Hip dysplasia signs", "Weight management", "Eye problems", "Heart conditions"],
    },
  ]

  return (
    <section className="py-20 px-6 bg-muted">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Quick Reference Guide</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Essential schedules and health monitoring for your golden retriever
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {schedules.map((schedule, index) => (
            <Card key={index} className="h-full bg-background">
              <CardHeader>
                <CardTitle className="text-xl text-primary">{schedule.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {schedule.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-secondary rounded-full flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto bg-card border-primary/20">
            <CardContent className="pt-6">
              <h3 className="text-2xl font-bold mb-4 text-primary">Key Stats</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">10-12</div>
                  <div className="text-sm text-muted-foreground">Years</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">55-75</div>
                  <div className="text-sm text-muted-foreground">Pounds</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">High</div>
                  <div className="text-sm text-muted-foreground">Energy</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">Friendly</div>
                  <div className="text-sm text-muted-foreground">Nature</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
