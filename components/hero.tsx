import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-background">
      {/* Gradient Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -ml-48 -mb-48"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                ✨ Welcome to StreamLine
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-balance leading-tight text-foreground">
                Automate Your Workflow in Minutes
              </h1>
              <p className="text-xl text-muted-foreground">
                Stop wasting time on repetitive tasks. StreamLine handles the heavy lifting so your team can focus on
                innovation and growth.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                Start Free Trial <ArrowRight size={20} />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-muted bg-transparent">
                Watch Demo
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-8 pt-8 border-t border-border">
              <div>
                <div className="text-2xl font-bold text-foreground">10K+</div>
                <p className="text-muted-foreground">Teams using StreamLine</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">98%</div>
                <p className="text-muted-foreground">Uptime Guaranteed</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">24/7</div>
                <p className="text-muted-foreground">Priority Support</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 border border-primary/20">
              <div className="bg-card rounded-lg p-6 space-y-4 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm font-semibold text-foreground">Workflow Active</span>
                </div>
                <div className="space-y-3">
                  <div className="h-2 bg-muted rounded w-3/4"></div>
                  <div className="h-2 bg-muted rounded w-1/2"></div>
                  <div className="h-2 bg-muted rounded w-2/3"></div>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">Tasks completed today</p>
                  <p className="text-3xl font-bold text-primary">247</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
