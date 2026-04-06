import Link from "next/link"
import { ArrowRight, Star } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "linear-gradient(135deg, oklch(0.25 0.04 48) 0%, oklch(0.35 0.06 52) 50%, oklch(0.28 0.05 50) 100%)",
        }}
      />

      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 25%, oklch(0.72 0.13 78) 0%, transparent 50%), radial-gradient(circle at 75% 75%, oklch(0.72 0.13 78) 0%, transparent 50%)",
        }}
      />

      {/* Hero image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/placeholder.svg?height=1080&width=1920"
          alt="Beautiful eggless celebration cake"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-medium mb-6 animate-fade-in"
            style={{ borderColor: "var(--gold)", color: "var(--gold)", backgroundColor: "rgba(184,142,61,0.1)" }}
          >
            <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            100% Eggless Home Bakery — Calgary & Edmonton
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight text-balance animate-fade-in-up">
            We Bake Everything{" "}
            <span style={{ color: "var(--gold)" }}>With Love</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-white/75 leading-relaxed max-w-xl animate-fade-in-up animation-delay-200">
            Handcrafted premium eggless cakes for every celebration. Custom designs, premium flavours, and pure ingredients — delivered with heart by Bavleen Kaur.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap gap-4 animate-fade-in-up animation-delay-400">
            <Link
              href="/custom-cake"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white transition-all duration-200 hover:opacity-90 hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
              style={{ backgroundColor: "var(--gold)" }}
            >
              Order Now
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold border-2 border-white/40 text-white hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              View Menu
            </Link>
          </div>

          {/* Trust stats */}
          <div className="mt-14 flex flex-wrap gap-8 animate-fade-in-up animation-delay-600">
            {[
              { value: "500+", label: "Happy Customers" },
              { value: "100%", label: "Eggless Cakes" },
              { value: "50+", label: "Cake Flavours" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-bold" style={{ color: "var(--gold)" }}>
                  {stat.value}
                </div>
                <div className="text-sm text-white/60 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" aria-hidden="true">
          <path
            d="M0 80L1440 80L1440 20C1200 70 960 0 720 30C480 60 240 10 0 40L0 80Z"
            fill="oklch(0.98 0.008 60)"
          />
        </svg>
      </div>
    </section>
  )
}
