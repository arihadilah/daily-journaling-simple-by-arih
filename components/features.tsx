import { Zap, Clock, BarChart3, Lock } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Process workflows 50x faster than manual methods. Real-time automation with millisecond response times.",
  },
  {
    icon: Clock,
    title: "Save Hours Daily",
    description: "Teams save an average of 15 hours per week. Focus on strategic work instead of repetitive tasks.",
  },
  {
    icon: BarChart3,
    title: "Deep Analytics",
    description:
      "Track every automation with detailed reports. Make data-driven decisions with comprehensive insights.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "Bank-level encryption and compliance certifications. Your data is protected with industry standards.",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-32 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-balance mb-4 text-foreground">
            Powerful Features Built for Teams
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to streamline your workflow and boost productivity
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-background border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
