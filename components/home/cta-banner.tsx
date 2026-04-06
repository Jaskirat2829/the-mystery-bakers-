import Link from "next/link"
import { ArrowRight, Clock, AlertCircle } from "lucide-react"

export default function CtaBanner() {
  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, oklch(0.25 0.04 48) 0%, oklch(0.35 0.06 52) 100%)",
      }}
    >
      {/* Gold accent circles */}
      <div
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-10"
        style={{ backgroundColor: "var(--gold)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full opacity-10"
        style={{ backgroundColor: "var(--gold)" }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-white text-balance mb-4">
          Ready to Order Your Dream Cake?
        </h2>
        <p className="text-white/70 text-lg mb-6 max-w-lg mx-auto">
          Every cake is handcrafted fresh to order. Limited weekly slots available — secure yours today!
        </p>

        {/* Notice */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
          style={{ backgroundColor: "rgba(184,142,61,0.2)", color: "var(--gold)" }}
        >
          <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
          3–4 days advance notice required for all orders
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/custom-cake"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white transition-all duration-200 hover:opacity-90 hover:shadow-2xl hover:-translate-y-0.5 active:scale-95 text-base"
            style={{ backgroundColor: "var(--gold)" }}
          >
            Build Your Custom Cake
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold border-2 border-white/40 text-white hover:bg-white/10 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 text-base"
          >
            Ask a Question
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs text-white/50">
          <span className="flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
            Prices include minimal design
          </span>
          <span className="flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
            Extra decoration/fondant costs extra
          </span>
        </div>
      </div>
    </section>
  )
}
