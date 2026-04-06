import Link from "next/link"
import { ArrowRight } from "lucide-react"

const cakes = [
  {
    name: "Classic Vanilla Dream",
    category: "Cream Cake",
    description: "Soft vanilla sponge layered with fresh cream and vanilla buttercream — timeless and delightful.",
    price: "From $40",
    tag: "Bestseller",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Chocolate Truffle",
    category: "Premium Cream Cake",
    description: "Rich, decadent chocolate sponge with truffle cream filling — a chocolate lover's dream.",
    price: "From $45",
    tag: "Premium",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Red Velvet Elegance",
    category: "Premium Cream Cake",
    description: "Velvet-soft red sponge with silky cream cheese frosting — gorgeous and indulgent.",
    price: "From $45",
    tag: "Premium",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Blueberry White Choc",
    category: "Premium Cream Cake",
    description: "Fresh blueberry compote with white chocolate cream — fruity, floral, and elegant.",
    price: "From $45",
    tag: "Premium",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Black Forest Special",
    category: "Cream Cake",
    description: "Classic black forest with cherries, dark chocolate shavings, and fresh whipped cream.",
    price: "From $40",
    tag: "Popular",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    name: "Banana Walnut Loaf",
    category: "Tea Cake",
    description: "Moist banana tea cake studded with crunchy walnuts — perfect with your afternoon chai.",
    price: "$16",
    tag: "Tea Cake",
    image: "/placeholder.svg?height=400&width=400",
  },
]

const tagColors: Record<string, string> = {
  Bestseller: "bg-amber-100 text-amber-700",
  Premium: "bg-purple-100 text-purple-700",
  Popular: "bg-rose-100 text-rose-700",
  "Tea Cake": "bg-green-100 text-green-700",
}

export default function FeaturedCakes() {
  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--gold)" }}>
              Our Specialities
            </p>
            <h2 className="font-display text-4xl font-bold text-foreground text-balance">
              Featured Cakes
            </h2>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-70 shrink-0"
            style={{ color: "var(--gold)" }}
          >
            View Full Menu
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cakes.map((cake) => (
            <div
              key={cake.name}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={cake.image}
                  alt={cake.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {cake.tag && (
                  <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${tagColors[cake.tag] ?? "bg-gray-100 text-gray-700"}`}>
                    {cake.tag}
                  </div>
                )}
              </div>
              <div className="p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
                  {cake.category}
                </p>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{cake.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{cake.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-bold" style={{ color: "var(--gold)" }}>
                    {cake.price}
                  </span>
                  <Link
                    href="/custom-cake"
                    className="px-4 py-2 rounded-full text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                  >
                    Order
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
