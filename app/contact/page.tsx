"use client"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { Phone, Instagram, MapPin, Clock, Send, Check } from "lucide-react"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1500)
  }

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section
        className="pt-32 pb-16 text-center"
        style={{ background: "linear-gradient(135deg, oklch(0.25 0.04 48) 0%, oklch(0.35 0.06 52) 100%)" }}
      >
        <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--gold)" }}>
          Get In Touch
        </p>
        <h1 className="font-display text-5xl font-bold text-white text-balance">Contact Us</h1>
        <p className="mt-4 text-white/70 max-w-md mx-auto">
          Have a question or want to place an order? We&apos;d love to hear from you!
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">Reach Out to Us</h2>

              <div className="space-y-5">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/14031234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-green-50 rounded-2xl border border-green-200 hover:bg-green-100 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-green-800 text-sm">WhatsApp / Phone</p>
                    <p className="text-green-700 font-bold">+1 (403) 123-4567</p>
                    <p className="text-xs text-green-600 mt-0.5">Tap to chat on WhatsApp</p>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com/themysterybakers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-card rounded-2xl border border-border hover:shadow-md transition-shadow group"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)" }}>
                    <Instagram className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Instagram</p>
                    <p className="font-bold" style={{ color: "var(--gold)" }}>@themysterybakers</p>
                    <p className="text-xs text-muted-foreground mt-0.5">DM us for quick responses</p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-4 p-4 bg-card rounded-2xl border border-border">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(184,142,61,0.12)" }}>
                    <MapPin className="w-5 h-5" style={{ color: "var(--gold)" }} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Serving</p>
                    <p className="font-bold text-foreground">Calgary & Edmonton</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Alberta, Canada</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4 p-4 bg-card rounded-2xl border border-border">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(184,142,61,0.12)" }}>
                    <Clock className="w-5 h-5" style={{ color: "var(--gold)" }} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">Response Time</p>
                    <p className="text-foreground font-medium">Within 24 hours</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Mon–Sun, 9am–8pm</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Notice box */}
            <div
              className="p-5 rounded-2xl text-sm space-y-2"
              style={{ backgroundColor: "rgba(184,142,61,0.08)", border: "1px solid var(--gold)" }}
            >
              <p className="font-bold text-foreground font-display">Order Notes</p>
              <ul className="space-y-1.5 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="shrink-0 mt-1 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--gold)" }} aria-hidden="true" />
                  3–4 days advance notice required
                </li>
                <li className="flex items-start gap-2">
                  <span className="shrink-0 mt-1 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--gold)" }} aria-hidden="true" />
                  Limited weekly slots — book early
                </li>
                <li className="flex items-start gap-2">
                  <span className="shrink-0 mt-1 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--gold)" }} aria-hidden="true" />
                  Premium flavours are +$5
                </li>
                <li className="flex items-start gap-2">
                  <span className="shrink-0 mt-1 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--gold)" }} aria-hidden="true" />
                  Extra decoration/fondant costs extra
                </li>
              </ul>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-3xl border border-border p-8 shadow-sm">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                    <Check className="w-8 h-8 text-green-600" aria-label="Message sent" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">
                    Thank you for reaching out! Bavleen will get back to you within 24 hours.
                    You can also WhatsApp us for a faster response.
                  </p>
                  <a
                    href="https://wa.me/14031234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full font-semibold text-white bg-green-500 hover:bg-green-600 transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-6">Send a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="contact-name">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="Priya Sharma"
                          value={form.name}
                          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="contact-phone">
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          placeholder="+1 (403) 000-0000"
                          value={form.phone}
                          onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="contact-email">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="priya@email.com"
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="contact-message">
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        placeholder="Tell us about your order, or ask us anything..."
                        value={form.message}
                        onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-white text-base transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
                      style={{ backgroundColor: "var(--gold)" }}
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" aria-hidden="true" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" aria-hidden="true" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
