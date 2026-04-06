import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Calgary, AB",
    rating: 5,
    text: "The Mystery Bakers made the most gorgeous birthday cake for my daughter — 100% eggless and absolutely delicious! Everyone at the party kept asking who baked it. Highly recommend!",
    cake: "Custom Birthday Cake",
  },
  {
    name: "Mandeep Singh",
    location: "Edmonton, AB",
    rating: 5,
    text: "Ordered a Red Velvet cake for our anniversary and it was beyond perfect. The flavours were rich, the design was elegant, and Bavleen was so helpful throughout the process.",
    cake: "Red Velvet Cake",
  },
  {
    name: "Anita Patel",
    location: "Calgary, AB",
    rating: 5,
    text: "Finally found a home bakery in Calgary that makes eggless cakes! The Blueberry White Chocolate cake was a showstopper at our family gathering. Will definitely order again!",
    cake: "Blueberry White Chocolate",
  },
  {
    name: "Ranjit Dhaliwal",
    location: "Edmonton, AB",
    rating: 5,
    text: "We got a custom theme cake for our son's Punjabi-themed birthday. Bavleen absolutely nailed the design and the cake was moist and flavourful. 10/10 experience.",
    cake: "Custom Theme Cake",
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--gold)" }}>
            Customer Love
          </p>
          <h2 className="font-display text-4xl font-bold text-foreground text-balance">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow duration-300 relative"
            >
              <Quote
                className="absolute top-4 right-4 w-8 h-8 opacity-10"
                style={{ color: "var(--gold)" }}
                aria-hidden="true"
              />
              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                ))}
              </div>
              <p className="text-foreground/80 leading-relaxed mb-5 text-sm">{t.text}</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: "var(--primary)" }}
                  aria-hidden="true"
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location} · {t.cake}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
