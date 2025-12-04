import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "StreamLine cut our workflow time in half. The automation is intuitive and the support team is incredibly responsive.",
    author: "Sarah Chen",
    role: "Operations Manager",
    company: "TechCorp",
    rating: 5,
  },
  {
    quote: "We saved over 200 hours in the first month alone. StreamLine has become essential to our daily operations.",
    author: "Marcus Johnson",
    role: "CEO",
    company: "InnovateCo",
    rating: 5,
  },
  {
    quote:
      "The best investment we made for our team. Simple to set up, powerful in execution, and the ROI is undeniable.",
    author: "Emily Rodriguez",
    role: "Product Lead",
    company: "StartupHub",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-balance mb-4 text-foreground">Loved by Teams Worldwide</h2>
          <p className="text-xl text-muted-foreground">See what our customers are saying about StreamLine</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card border border-border rounded-xl p-8">
              <div className="flex gap-1 mb-4">
                {Array(testimonial.rating)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed">"{testimonial.quote}"</p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role} at {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
