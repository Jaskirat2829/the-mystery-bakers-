import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import Link from "next/link"
import { Info, ArrowRight, Check } from "lucide-react"

const creamCakeSizes = [
  { size: "Small", weight: "1.5 lb", price: 40, serves: "6–8 people" },
  { size: "Medium", weight: "2 lb", price: 55, serves: "10–12 people" },
  { size: "Large", weight: "3 lb", price: 70, serves: "15–18 people" },
  { size: "Party", weight: "4 lb", price: 90, serves: "20–25 people" },
]

const regularFlavours = [
  "Vanilla",
  "Chocolate",
  "Butterscotch",
  "Black Forest",
  "Strawberry",
  "Pineapple",
  "White Forest",
]

const premiumFlavours = [
  "Blueberry White Chocolate",
  "Chocolate Truffle",
  "Chocolate Walnut Truffle",
  "Red Velvet",
]

const teaCakes = [
  { name: "Banana Walnut", price: 16, description: "Moist banana loaf with crunchy walnuts" },
  { name: "Chocolate Chip", price: 16, description: "Classic chocolate chip tea cake" },
  { name: "Chocolate Walnut", price: 17, description: "Rich chocolate with walnut pieces" },
  { name: "Dry Fruit", price: 18, description: "Packed with premium mixed dry fruits" },
]

export default function MenuPage() {
  return (
    <main>
      <Navbar />

      {/* Page hero */}
      <section
        className="pt-32 pb-16 text-center"
        style={{ background: "linear-gradient(135deg, oklch(0.25 0.04 48) 0%, oklch(0.35 0.06 52) 100%)" }}
      >
        <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--gold)" }}>
          Our Offerings
        </p>
        <h1 className="font-display text-5xl font-bold text-white text-balance">
          Menu & Prices
        </h1>
        <p className="mt-4 text-white/70 max-w-lg mx-auto">
          All our cakes are 100% eggless, made fresh to order with premium ingredients.
        </p>
      </section>

      {/* Important notice */}
      <div className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-3 justify-center text-sm text-amber-800">
            <Info className="w-4 h-4 shrink-0 text-amber-600" aria-hidden="true" />
            <span className="font-semibold">Important:</span>
            <span>Orders require 3–4 days advance notice.</span>
            <span className="hidden sm:inline">|</span>
            <span>Limited weekly slots — book early!</span>
            <span className="hidden sm:inline">|</span>
            <span>Prices include minimal design. Extra decoration/fondant costs extra.</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* Cream Cakes pricing */}
        <section>
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: "var(--gold)" }}>
              Section 01
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground">Cream Cakes</h2>
            <p className="mt-2 text-muted-foreground">Choose your size and flavour below.</p>
          </div>

          {/* Size table */}
          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ backgroundColor: "var(--primary)" }}>
                  <th className="text-left px-6 py-4 font-semibold text-primary-foreground">Size</th>
                  <th className="text-left px-6 py-4 font-semibold text-primary-foreground">Weight</th>
                  <th className="text-left px-6 py-4 font-semibold text-primary-foreground">Serves</th>
                  <th className="text-right px-6 py-4 font-semibold text-primary-foreground">Price</th>
                </tr>
              </thead>
              <tbody>
                {creamCakeSizes.map((row, i) => (
                  <tr
                    key={row.size}
                    className={`border-t border-border transition-colors hover:bg-secondary ${i % 2 === 0 ? "bg-card" : "bg-background"}`}
                  >
                    <td className="px-6 py-4 font-semibold text-foreground">{row.size}</td>
                    <td className="px-6 py-4 text-muted-foreground">{row.weight}</td>
                    <td className="px-6 py-4 text-muted-foreground">{row.serves}</td>
                    <td className="px-6 py-4 text-right font-bold text-lg" style={{ color: "var(--gold)" }}>
                      ${row.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Premium note */}
          <div
            className="mt-4 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium"
            style={{ backgroundColor: "rgba(184,142,61,0.1)", color: "var(--brown-dark)" }}
          >
            <span className="font-bold" style={{ color: "var(--gold)" }}>Note:</span>
            Premium flavours are +$5 on any size.
          </div>

          {/* Flavours */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Regular */}
            <div className="bg-card rounded-2xl border border-border p-6">
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Regular Flavours</h3>
              <ul className="space-y-2">
                {regularFlavours.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-green-500 shrink-0" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            {/* Premium */}
            <div
              className="rounded-2xl border p-6"
              style={{ backgroundColor: "rgba(184,142,61,0.06)", borderColor: "var(--gold)" }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-xl font-bold text-foreground">Premium Flavours</h3>
                <span
                  className="px-3 py-1 rounded-full text-xs font-bold"
                  style={{ backgroundColor: "var(--gold)", color: "white" }}
                >
                  +$5
                </span>
              </div>
              <ul className="space-y-2">
                {premiumFlavours.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 shrink-0" style={{ color: "var(--gold)" }} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Divider */}
        <hr className="border-border" />

        {/* Tea / Dry Cakes */}
        <section>
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: "var(--gold)" }}>
              Section 02
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground">Tea & Dry Cakes</h2>
            <p className="mt-2 text-muted-foreground">Perfect with your morning or evening chai.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {teaCakes.map((cake) => (
              <div
                key={cake.name}
                className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
              >
                <div
                  className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl"
                  style={{ backgroundColor: "var(--secondary)" }}
                  aria-hidden="true"
                >
                  🫖
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-1">{cake.name}</h3>
                <p className="text-xs text-muted-foreground mb-4">{cake.description}</p>
                <p className="font-display text-2xl font-bold" style={{ color: "var(--gold)" }}>
                  ${cake.price}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Order CTA */}
        <div
          className="rounded-3xl p-8 text-center"
          style={{ background: "linear-gradient(135deg, oklch(0.25 0.04 48) 0%, oklch(0.35 0.06 52) 100%)" }}
        >
          <h3 className="font-display text-3xl font-bold text-white mb-3">
            Ready to Place Your Order?
          </h3>
          <p className="text-white/70 mb-6 max-w-md mx-auto">
            Use our custom cake builder to choose your size, flavour, and design — and get an instant price!
          </p>
          <Link
            href="/custom-cake"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white transition-all duration-200 hover:opacity-90"
            style={{ backgroundColor: "var(--gold)" }}
          >
            Build Your Cake
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
