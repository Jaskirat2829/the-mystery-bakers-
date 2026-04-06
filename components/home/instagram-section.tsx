import { Instagram } from "lucide-react"

const posts = [
  { id: 1, alt: "Birthday cake with floral design", image: "/placeholder.svg?height=300&width=300" },
  { id: 2, alt: "Custom wedding cake", image: "/placeholder.svg?height=300&width=300" },
  { id: 3, alt: "Chocolate truffle cake slice", image: "/placeholder.svg?height=300&width=300" },
  { id: 4, alt: "Red velvet cupcakes", image: "/placeholder.svg?height=300&width=300" },
  { id: 5, alt: "Custom theme birthday cake", image: "/placeholder.svg?height=300&width=300" },
  { id: 6, alt: "Blueberry cream cake", image: "/placeholder.svg?height=300&width=300" },
]

export default function InstagramSection() {
  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--gold)" }}>
            Social Gallery
          </p>
          <h2 className="font-display text-4xl font-bold text-foreground mb-4 text-balance">
            Follow Us on Instagram
          </h2>
          <a
            href="https://instagram.com/themysterybakers"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-lg font-semibold hover:opacity-75 transition-opacity"
            style={{ color: "var(--gold)" }}
          >
            <Instagram className="w-5 h-5" aria-hidden="true" />
            @themysterybakers
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {posts.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com/themysterybakers"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl"
              aria-label={`View ${post.alt} on Instagram`}
            >
              <img
                src={post.image}
                alt={post.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300 flex items-center justify-center">
                <Instagram className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://instagram.com/themysterybakers"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 font-semibold text-sm transition-all duration-200 hover:opacity-75 active:scale-95"
            style={{ borderColor: "var(--gold)", color: "var(--gold)" }}
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
            See More on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
