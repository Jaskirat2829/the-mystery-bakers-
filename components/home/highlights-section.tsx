import { Leaf, Sparkles, Heart, Clock } from "lucide-react"

const highlights = [
  {
    icon: Leaf,
    title: "100% Eggless",
    description:
      "Every cake we bake is completely eggless — perfect for vegetarians and those with dietary preferences, without compromising on taste.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Sparkles,
    title: "Gluten-Free Options",
    description:
      "We offer gluten-free cake options crafted with care, so everyone at the table can enjoy a slice of happiness.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Heart,
    title: "Custom Cakes",
    description:
      "From theme cakes to wedding centrepieces — we design every cake to match your vision and make your special day unforgettable.",
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
  {
    icon: Clock,
    title: "3–4 Days Notice",
    description:
      "We bake fresh to order. Please place your order at least 3–4 days in advance. Limited weekly slots — book early!",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
]

export default function HighlightsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--gold)" }}>
            Why Choose Us
          </p>
          <h2 className="font-display text-4xl font-bold text-foreground text-balance">
            Baked With Purpose, Served With Pride
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Every cake from The Mystery Bakers is made with the finest ingredients and plenty of love.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group p-6 rounded-2xl bg-card border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
