import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    description: "Perfect for individuals",
    price: "$29",
    period: "/month",
    features: ["Up to 100 workflows", "Basic automation", "Email support", "Community access", "99% uptime SLA"],
    cta: "Start Free Trial",
    variant: "outline",
  },
  {
    name: "Professional",
    description: "For growing teams",
    price: "$99",
    period: "/month",
    features: [
      "Unlimited workflows",
      "Advanced automation",
      "Priority support",
      "Team collaboration",
      "99.9% uptime SLA",
      "Custom integrations",
      "API access",
    ],
    cta: "Get Started",
    variant: "default",
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For large organizations",
    price: "Custom",
    period: "pricing",
    features: [
      "Everything in Pro",
      "Dedicated support",
      "Advanced security",
      "SSO & SAML",
      "99.99% uptime SLA",
      "On-premises option",
      "Custom SLA",
    ],
    cta: "Contact Sales",
    variant: "outline",
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-32 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-balance mb-4 text-foreground">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-muted-foreground">
            Choose the perfect plan for your team. Always flexible to scale.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-4">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-xl border transition-all ${
                plan.highlighted
                  ? "bg-gradient-to-br from-primary/5 to-accent/5 border-primary/50 ring-2 ring-primary/20 scale-105 md:scale-100"
                  : "bg-background border-border hover:border-primary/50"
              }`}
            >
              <div className="p-8">
                {plan.highlighted && (
                  <div className="mb-4 inline-block px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground mb-6">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground ml-2">{plan.period}</span>
                </div>

                <Button className="w-full mb-8" variant={plan.highlighted ? "default" : "outline"} size="lg">
                  {plan.cta}
                </Button>

                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check size={20} className="text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
