import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import Link from "next/link"
import { Heart, Award, Users, Leaf, ArrowRight } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Baked With Love",
    description: "Every cake is a labour of love. Bavleen puts her heart into every batch, ensuring each creation is special.",
  },
  {
    icon: Leaf,
    title: "Pure Ingredients",
    description: "We use only the finest, freshest ingredients — no artificial colours, no shortcuts, just honest baking.",
  },
  {
    icon: Award,
    title: "100% Eggless",
    description: "Our entire menu is eggless — crafted to be enjoyed by everyone, without compromising on flavour or texture.",
  },
  {
    icon: Users,
    title: "Community First",
    description: "We proudly serve the South Asian and broader Calgary & Edmonton communities, celebrating every milestone together.",
  },
]

const milestones = [
  { year: "2019", text: "Started baking from home kitchen in Calgary as a passion project." },
  { year: "2020", text: "First custom cake order — a 3-tier wedding cake for a family friend." },
  { year: "2021", text: "Grew to 100+ happy customers. Expanded to serve Edmonton orders." },
  { year: "2022", text: "Launched @themysterybakers on Instagram — community love grew fast!" },
  { year: "2023", text: "500+ cakes delivered. Introduced premium flavour range." },
  { year: "2024", text: "Opened online ordering. Serving both Calgary & Edmonton weekly." },
]

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section
        className="pt-32 pb-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, oklch(0.25 0.04 48) 0%, oklch(0.35 0.06 52) 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ color: "var(--gold)" }}>
                Our Story
              </p>
              <h1 className="font-display text-5xl font-bold text-white text-balance leading-tight mb-6">
                A Passion for Baking, A Mission for Purity
              </h1>
              <p className="text-white/75 leading-relaxed text-lg">
                The Mystery Bakers was born from Bavleen Kaur&apos;s deep love for baking and her commitment to creating
                cakes that everyone can enjoy — beautifully crafted, 100% eggless, and made with pure ingredients.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div
                  className="w-72 h-72 lg:w-80 lg:h-80 rounded-3xl overflow-hidden border-4"
                  style={{ borderColor: "var(--gold)" }}
                >
                  <img
                    src="/placeholder.svg?height=320&width=320"
                    alt="Bavleen Kaur — Founder of The Mystery Bakers"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="absolute -bottom-4 -right-4 px-5 py-3 rounded-2xl shadow-lg"
                  style={{ backgroundColor: "var(--gold)" }}
                >
                  <p className="text-white text-sm font-bold">Bavleen Kaur</p>
                  <p className="text-white/80 text-xs">Founder & Head Baker</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* Story */}
        <section className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--gold)" }}>
            The Beginning
          </p>
          <h2 className="font-display text-3xl font-bold text-foreground mb-6">From Kitchen Dreams to Community Smiles</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed text-left">
            <p>
              Bavleen Kaur always believed that the best cakes come from the heart. Growing up in a family that
              celebrated every occasion with homemade sweets, she developed a deep passion for baking — especially
              creating desserts that could be enjoyed by everyone, regardless of dietary preferences.
            </p>
            <p>
              When she moved to Calgary, she noticed a gap: there were very few options for quality, beautifully
              crafted eggless cakes. So she decided to fill that gap herself. What started as weekend baking for
              friends and family quickly turned into something much bigger.
            </p>
            <p>
              Today, The Mystery Bakers serves hundreds of families across Calgary and Edmonton, crafting custom cakes
              for birthdays, weddings, anniversaries, and every celebration in between. Every single cake is 100%
              eggless, made fresh to order, and decorated with care and creativity.
            </p>
            <p>
              Bavleen&apos;s philosophy is simple: <em>&ldquo;If it&apos;s not good enough for my own family, it&apos;s not good enough for yours.&rdquo;</em>
            </p>
          </div>
        </section>

        {/* Values */}
        <section>
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--gold)" }}>
              What We Stand For
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon
              return (
                <div key={v.title} className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: "rgba(184,142,61,0.12)" }}
                  >
                    <Icon className="w-6 h-6" style={{ color: "var(--gold)" }} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Timeline */}
        <section>
          <div className="text-center mb-10">
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--gold)" }}>
              Our Journey
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground">Milestones</h2>
          </div>
          <div className="max-w-2xl mx-auto">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-5 pb-8 last:pb-0">
                <div className="flex flex-col items-center">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ backgroundColor: "var(--primary)" }}
                  >
                    {m.year.slice(2)}
                  </div>
                  {i < milestones.length - 1 && <div className="w-px flex-1 mt-2 bg-border" aria-hidden="true" />}
                </div>
                <div className="pt-1 pb-6">
                  <p className="font-semibold text-sm mb-0.5" style={{ color: "var(--gold)" }}>{m.year}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div
          className="rounded-3xl p-8 text-center"
          style={{ background: "linear-gradient(135deg, oklch(0.25 0.04 48) 0%, oklch(0.35 0.06 52) 100%)" }}
        >
          <h3 className="font-display text-3xl font-bold text-white mb-3">Let&apos;s Bake Something Special Together</h3>
          <p className="text-white/70 mb-6 max-w-md mx-auto">
            Whether it&apos;s a birthday, wedding, or just a Tuesday — every occasion deserves a beautiful cake.
          </p>
          <Link
            href="/custom-cake"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white transition-all duration-200 hover:opacity-90"
            style={{ backgroundColor: "var(--gold)" }}
          >
            Order Your Cake
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
