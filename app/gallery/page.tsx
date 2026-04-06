"use client"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { cn } from "@/lib/utils"

type Category = "All" | "Birthday Cakes" | "Wedding Cakes" | "Custom Theme Cakes"

const categories: Category[] = ["All", "Birthday Cakes", "Wedding Cakes", "Custom Theme Cakes"]

const galleryItems = [
  { id: 1, category: "Birthday Cakes", title: "Pastel Floral Birthday", size: "2 lb", image: "/placeholder.svg?height=400&width=400" },
  { id: 2, category: "Wedding Cakes", title: "Elegant 3-Tier White", size: "Custom", image: "/placeholder.svg?height=500&width=400" },
  { id: 3, category: "Custom Theme Cakes", title: "Galaxy Theme Cake", size: "3 lb", image: "/placeholder.svg?height=400&width=400" },
  { id: 4, category: "Birthday Cakes", title: "Red Velvet Birthday", size: "2 lb", image: "/placeholder.svg?height=400&width=400" },
  { id: 5, category: "Custom Theme Cakes", title: "Unicorn Fantasy Cake", size: "3 lb", image: "/placeholder.svg?height=500&width=400" },
  { id: 6, category: "Wedding Cakes", title: "Gold Leaf Wedding Cake", size: "Custom", image: "/placeholder.svg?height=400&width=400" },
  { id: 7, category: "Birthday Cakes", title: "Chocolate Truffle Birthday", size: "1.5 lb", image: "/placeholder.svg?height=400&width=400" },
  { id: 8, category: "Custom Theme Cakes", title: "Travel Theme Cake", size: "2 lb", image: "/placeholder.svg?height=400&width=400" },
  { id: 9, category: "Birthday Cakes", title: "Butterscotch Layer Cake", size: "3 lb", image: "/placeholder.svg?height=400&width=400" },
  { id: 10, category: "Wedding Cakes", title: "Rustic Floral Wedding", size: "Custom", image: "/placeholder.svg?height=500&width=400" },
  { id: 11, category: "Custom Theme Cakes", title: "Punjabi Theme Cake", size: "4 lb", image: "/placeholder.svg?height=400&width=400" },
  { id: 12, category: "Birthday Cakes", title: "Strawberry Dream", size: "2 lb", image: "/placeholder.svg?height=400&width=400" },
]

export default function GalleryPage() {
  const [active, setActive] = useState<Category>("All")

  const filtered = active === "All" ? galleryItems : galleryItems.filter((i) => i.category === active)

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section
        className="pt-32 pb-16 text-center"
        style={{ background: "linear-gradient(135deg, oklch(0.25 0.04 48) 0%, oklch(0.35 0.06 52) 100%)" }}
      >
        <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--gold)" }}>
          Our Creations
        </p>
        <h1 className="font-display text-5xl font-bold text-white text-balance">Cake Gallery</h1>
        <p className="mt-4 text-white/70 max-w-md mx-auto">
          Browse our portfolio of handcrafted eggless cakes — each one made with love.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-semibold border-2 transition-all duration-200",
                active === cat
                  ? "text-white border-transparent"
                  : "border-border text-muted-foreground hover:border-muted-foreground hover:text-foreground"
              )}
              style={active === cat ? { backgroundColor: "var(--primary)", borderColor: "var(--primary)" } : {}}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-style grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="break-inside-avoid group relative overflow-hidden rounded-2xl bg-card border border-border hover:shadow-xl transition-all duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
                  {item.category}
                </p>
                <h3 className="font-display font-bold text-foreground">{item.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Size: {item.size}</p>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300 rounded-2xl" aria-hidden="true" />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No items found in this category.
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-5 text-lg">Love what you see? Let&apos;s create your dream cake!</p>
          <a
            href="/custom-cake"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white text-base transition-all duration-200 hover:opacity-90"
            style={{ backgroundColor: "var(--gold)" }}
          >
            Order a Custom Cake
          </a>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
