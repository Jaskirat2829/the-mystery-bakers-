import Link from "next/link"
import { Cake, Instagram, Phone, MapPin, Heart } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--gold)" }}>
                <Cake className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-display text-lg font-bold leading-tight">The Mystery Bakers</div>
                <div className="text-xs tracking-widest uppercase opacity-70">by Bavleen Kaur</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed opacity-70 mt-4">
              Premium 100% eggless home bakery serving Calgary & Edmonton with love, quality, and beautiful cakes for every celebration.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://instagram.com/themysterybakers"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-white/60 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/14031234567"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-white/60 transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-base font-semibold mb-4" style={{ color: "var(--gold)" }}>Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Menu & Prices" },
                { href: "/custom-cake", label: "Custom Cake" },
                { href: "/gallery", label: "Gallery" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-70 hover:opacity-100 transition-opacity hover:text-amber-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-display text-base font-semibold mb-4" style={{ color: "var(--gold)" }}>Important Info</h3>
            <ul className="space-y-2 text-sm opacity-70">
              <li>Orders need 3–4 days advance notice</li>
              <li>Limited slots per week — book early</li>
              <li>Prices include minimal design</li>
              <li>Extra decoration/fondant costs extra</li>
              <li>Premium flavours +$5</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-base font-semibold mb-4" style={{ color: "var(--gold)" }}>Find Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2 opacity-70">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
                <span>Calgary & Edmonton, Alberta, Canada</span>
              </div>
              <div className="flex items-center gap-2 opacity-70">
                <Phone className="w-4 h-4 shrink-0" style={{ color: "var(--gold)" }} />
                <a href="tel:+14031234567" className="hover:opacity-100 transition-opacity">
                  +1 (403) 123-4567
                </a>
              </div>
              <div className="flex items-center gap-2 opacity-70">
                <Instagram className="w-4 h-4 shrink-0" style={{ color: "var(--gold)" }} />
                <a
                  href="https://instagram.com/themysterybakers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-100 transition-opacity"
                >
                  @themysterybakers
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm opacity-50">
          <p>&copy; {new Date().getFullYear()} The Mystery Bakers. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 fill-current mx-1 text-red-400" /> by Bavleen Kaur
          </p>
        </div>
      </div>
    </footer>
  )
}
