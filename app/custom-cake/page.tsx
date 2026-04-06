"use client"

import { useState, useCallback } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { Check, Upload, X, Info, ShoppingBag, CreditCard } from "lucide-react"
import { cn } from "@/lib/utils"

// ─── Data ────────────────────────────────────────────────────────────────────

const sizes = [
  { id: "small", label: "Small", weight: "1.5 lb", price: 40, serves: "6–8" },
  { id: "medium", label: "Medium", weight: "2 lb", price: 55, serves: "10–12" },
  { id: "large", label: "Large", weight: "3 lb", price: 70, serves: "15–18" },
  { id: "party", label: "Party", weight: "4 lb", price: 90, serves: "20–25" },
]

const flavours = {
  regular: ["Vanilla", "Chocolate", "Butterscotch", "Black Forest", "Strawberry", "Pineapple", "White Forest"],
  premium: ["Blueberry White Chocolate", "Chocolate Truffle", "Chocolate Walnut Truffle", "Red Velvet"],
}

const PREMIUM_SURCHARGE = 5

// ─── Types ───────────────────────────────────────────────────────────────────

type OrderStep = "builder" | "details" | "payment" | "confirmation"

interface FormState {
  size: string
  flavour: string
  message: string
  referenceImage: File | null
  deliveryDate: string
  name: string
  phone: string
  address: string
  city: string
  deliveryType: "pickup" | "delivery"
  paymentMethod: "card" | "cod"
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function calcPrice(sizeId: string, flavour: string, deliveryType: string): number {
  const size = sizes.find((s) => s.id === sizeId)
  if (!size) return 0
  const isPremium = flavours.premium.includes(flavour)
  const deliveryFee = deliveryType === "delivery" ? 10 : 0
  return size.price + (isPremium ? PREMIUM_SURCHARGE : 0) + deliveryFee
}

// Get tomorrow + 3 days as min date
function getMinDate() {
  const d = new Date()
  d.setDate(d.getDate() + 3)
  return d.toISOString().split("T")[0]
}

// ─── Steps component ─────────────────────────────────────────────────────────

function StepIndicator({ step, current }: { step: number; label: string; current: OrderStep }) {
  const steps: OrderStep[] = ["builder", "details", "payment", "confirmation"]
  const idx = steps.indexOf(current)
  const isActive = steps.indexOf(current) >= step - 1
  const isDone = steps.indexOf(current) > step - 1
  return (
    <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300",
      isDone ? "bg-green-500 border-green-500 text-white" :
      isActive ? "border-current text-current" : "border-border text-muted-foreground"
    )}
    style={isActive && !isDone ? { borderColor: "var(--gold)", color: "var(--gold)" } : {}}
    >
      {isDone ? <Check className="w-4 h-4" aria-hidden="true" /> : step}
    </div>
  )
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function CustomCakePage() {
  const [step, setStep] = useState<OrderStep>("builder")
  const [form, setForm] = useState<FormState>({
    size: "medium",
    flavour: "Vanilla",
    message: "",
    referenceImage: null,
    deliveryDate: "",
    name: "",
    phone: "",
    address: "",
    city: "Calgary",
    deliveryType: "pickup",
    paymentMethod: "card",
  })
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [isProcessing, setIsProcessing] = useState(false)

  const totalPrice = calcPrice(form.size, form.flavour, form.deliveryType)

  const set = <K extends keyof FormState>(key: K, val: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: val }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    set("referenceImage", file)
    const reader = new FileReader()
    reader.onloadend = () => setImagePreview(reader.result as string)
    reader.readAsDataURL(file)
  }, [])

  const validateBuilder = () => {
    const errs: typeof errors = {}
    if (!form.deliveryDate) errs.deliveryDate = "Please select a delivery date."
    return errs
  }

  const validateDetails = () => {
    const errs: typeof errors = {}
    if (!form.name.trim()) errs.name = "Name is required."
    if (!form.phone.trim()) errs.phone = "Phone number is required."
    if (form.deliveryType === "delivery" && !form.address.trim()) errs.address = "Address is required for delivery."
    return errs
  }

  const handleNext = () => {
    if (step === "builder") {
      const errs = validateBuilder()
      if (Object.keys(errs).length) { setErrors(errs); return }
      setStep("details")
    } else if (step === "details") {
      const errs = validateDetails()
      if (Object.keys(errs).length) { setErrors(errs); return }
      setStep("payment")
    } else if (step === "payment") {
      setIsProcessing(true)
      setTimeout(() => { setIsProcessing(false); setStep("confirmation") }, 2000)
    }
  }

  const isPremiumFlavour = flavours.premium.includes(form.flavour)

  if (step === "confirmation") {
    return (
      <main>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-16">
          <div className="max-w-md w-full text-center bg-card rounded-3xl border border-border p-10 shadow-xl">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" aria-label="Order confirmed" />
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-3">Order Confirmed!</h1>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Thank you, <strong>{form.name}</strong>! Your order for a{" "}
              <strong>{form.size} {form.flavour}</strong> cake has been received.
              Bavleen will reach out to you shortly via WhatsApp or phone.
            </p>
            <div className="bg-secondary rounded-2xl p-4 text-sm text-left space-y-2 mb-6">
              <p><span className="font-medium">Date:</span> {form.deliveryDate}</p>
              <p><span className="font-medium">Total:</span> ${totalPrice} CAD</p>
              <p><span className="font-medium">Payment:</span> {form.paymentMethod === "card" ? "Credit/Debit Card" : "Cash on Delivery"}</p>
              <p><span className="font-medium">{form.deliveryType === "pickup" ? "Pickup" : "Delivery"}:</span> {form.deliveryType === "delivery" ? form.address + ", " + form.city : "Home Bakery"}</p>
            </div>
            <a
              href="https://wa.me/14031234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white bg-green-500 hover:bg-green-600 transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <Footer />
        <WhatsAppButton />
      </main>
    )
  }

  const stepLabels = ["Build Cake", "Your Details", "Payment"]

  return (
    <main>
      <Navbar />

      {/* Page header */}
      <section
        className="pt-32 pb-12 text-center"
        style={{ background: "linear-gradient(135deg, oklch(0.25 0.04 48) 0%, oklch(0.35 0.06 52) 100%)" }}
      >
        <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--gold)" }}>
          Design Your Cake
        </p>
        <h1 className="font-display text-5xl font-bold text-white text-balance">Custom Cake Builder</h1>
        <p className="mt-3 text-white/70">Choose your size, flavour, and details — get instant pricing.</p>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-3 mb-10">
          {stepLabels.map((label, i) => (
            <div key={label} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <StepIndicator step={i + 1} label={label} current={step} />
                <span className={cn("text-sm font-medium hidden sm:block",
                  (["builder","details","payment","confirmation"] as OrderStep[]).indexOf(step) >= i
                    ? "text-foreground" : "text-muted-foreground"
                )}>
                  {label}
                </span>
              </div>
              {i < stepLabels.length - 1 && (
                <div className="w-12 h-px bg-border" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-8">

            {/* STEP 1: BUILDER */}
            {step === "builder" && (
              <>
                {/* Size */}
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h2 className="font-display text-xl font-bold text-foreground mb-5">1. Select Cake Size</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {sizes.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => set("size", s.id)}
                        className={cn(
                          "p-4 rounded-xl border-2 text-center transition-all duration-200 hover:shadow-md",
                          form.size === s.id
                            ? "border-current"
                            : "border-border hover:border-muted-foreground"
                        )}
                        style={form.size === s.id ? { borderColor: "var(--gold)", backgroundColor: "rgba(184,142,61,0.06)" } : {}}
                      >
                        <div className="font-bold text-foreground">{s.label}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{s.weight}</div>
                        <div className="text-xs text-muted-foreground">Serves {s.serves}</div>
                        <div className="font-bold mt-2" style={{ color: "var(--gold)" }}>${s.price}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Flavour */}
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h2 className="font-display text-xl font-bold text-foreground mb-5">2. Choose Flavour</h2>
                  <div className="mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Regular Flavours</p>
                    <div className="flex flex-wrap gap-2">
                      {flavours.regular.map((f) => (
                        <button
                          key={f}
                          onClick={() => set("flavour", f)}
                          className={cn(
                            "px-3.5 py-1.5 rounded-full text-sm font-medium border transition-all duration-200",
                            form.flavour === f
                              ? "text-white border-transparent"
                              : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                          )}
                          style={form.flavour === f ? { backgroundColor: "var(--primary)", borderColor: "var(--primary)" } : {}}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--gold)" }}>
                      Premium Flavours (+$5)
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {flavours.premium.map((f) => (
                        <button
                          key={f}
                          onClick={() => set("flavour", f)}
                          className={cn(
                            "px-3.5 py-1.5 rounded-full text-sm font-medium border transition-all duration-200",
                            form.flavour === f
                              ? "text-white border-transparent"
                              : "border-amber-300 text-amber-700 hover:bg-amber-50"
                          )}
                          style={form.flavour === f ? { backgroundColor: "var(--gold)", borderColor: "var(--gold)" } : {}}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Custom message */}
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h2 className="font-display text-xl font-bold text-foreground mb-5">3. Cake Message & Reference</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="cake-message">
                        Message on cake <span className="text-muted-foreground font-normal">(optional)</span>
                      </label>
                      <input
                        id="cake-message"
                        type="text"
                        placeholder="e.g. Happy Birthday Priya!"
                        value={form.message}
                        onChange={(e) => set("message", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-shadow"
                        style={{ "--tw-ring-color": "var(--gold)" } as React.CSSProperties}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Reference image <span className="text-muted-foreground font-normal">(optional)</span>
                      </label>
                      {imagePreview ? (
                        <div className="relative w-32 h-32 rounded-xl overflow-hidden border border-border">
                          <img src={imagePreview} alt="Reference cake" className="w-full h-full object-cover" />
                          <button
                            onClick={() => { set("referenceImage", null); setImagePreview(null) }}
                            className="absolute top-1 right-1 w-6 h-6 rounded-full bg-foreground/70 flex items-center justify-center text-white hover:bg-foreground transition-colors"
                            aria-label="Remove image"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-muted-foreground transition-colors bg-background">
                          <Upload className="w-6 h-6 text-muted-foreground mb-2" aria-hidden="true" />
                          <span className="text-sm text-muted-foreground">Upload reference photo</span>
                          <input type="file" accept="image/*" className="sr-only" onChange={handleImageUpload} />
                        </label>
                      )}
                    </div>
                  </div>
                </div>

                {/* Date */}
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h2 className="font-display text-xl font-bold text-foreground mb-2">4. Pickup / Delivery Date</h2>
                  <div
                    className="flex items-center gap-2 text-xs px-3 py-2 rounded-lg mb-4"
                    style={{ backgroundColor: "rgba(184,142,61,0.1)", color: "var(--brown-dark)" }}
                  >
                    <Info className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--gold)" }} aria-hidden="true" />
                    Minimum 3–4 days advance notice required
                  </div>
                  <input
                    type="date"
                    value={form.deliveryDate}
                    min={getMinDate()}
                    onChange={(e) => set("deliveryDate", e.target.value)}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border bg-background text-sm text-foreground focus:outline-none focus:ring-2 transition-shadow",
                      errors.deliveryDate ? "border-destructive" : "border-input"
                    )}
                  />
                  {errors.deliveryDate && <p className="mt-1.5 text-xs text-destructive">{errors.deliveryDate}</p>}
                </div>
              </>
            )}

            {/* STEP 2: DETAILS */}
            {step === "details" && (
              <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
                <h2 className="font-display text-xl font-bold text-foreground">Your Details</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="name">Full Name *</label>
                    <input id="name" type="text" placeholder="Priya Sharma" value={form.name} onChange={(e) => set("name", e.target.value)}
                      className={cn("w-full px-4 py-3 rounded-xl border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none", errors.name ? "border-destructive" : "border-input")} />
                    {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="phone">Phone / WhatsApp *</label>
                    <input id="phone" type="tel" placeholder="+1 (403) 000-0000" value={form.phone} onChange={(e) => set("phone", e.target.value)}
                      className={cn("w-full px-4 py-3 rounded-xl border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none", errors.phone ? "border-destructive" : "border-input")} />
                    {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
                  </div>
                </div>

                {/* Delivery type */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">Pickup or Delivery?</p>
                  <div className="grid grid-cols-2 gap-3">
                    {(["pickup", "delivery"] as const).map((type) => (
                      <button key={type} onClick={() => set("deliveryType", type)}
                        className={cn("p-4 rounded-xl border-2 text-center transition-all duration-200 capitalize font-medium text-sm",
                          form.deliveryType === type ? "text-white border-transparent" : "border-border text-muted-foreground hover:border-muted-foreground"
                        )}
                        style={form.deliveryType === type ? { backgroundColor: "var(--primary)", borderColor: "var(--primary)" } : {}}>
                        {type === "pickup" ? "Pickup (Free)" : "Delivery (+$10)"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* City + address if delivery */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="city">City</label>
                  <select id="city" value={form.city} onChange={(e) => set("city", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none">
                    <option value="Calgary">Calgary</option>
                    <option value="Edmonton">Edmonton</option>
                  </select>
                </div>

                {form.deliveryType === "delivery" && (
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="address">Delivery Address *</label>
                    <textarea id="address" rows={3} placeholder="Street address, unit number, postal code"
                      value={form.address} onChange={(e) => set("address", e.target.value)}
                      className={cn("w-full px-4 py-3 rounded-xl border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none resize-none",
                        errors.address ? "border-destructive" : "border-input")} />
                    {errors.address && <p className="mt-1 text-xs text-destructive">{errors.address}</p>}
                  </div>
                )}
              </div>
            )}

            {/* STEP 3: PAYMENT */}
            {step === "payment" && (
              <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
                <h2 className="font-display text-xl font-bold text-foreground">Payment Method</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {([
                    { id: "card", label: "Credit / Debit Card", sub: "Secure online payment" },
                    { id: "cod", label: "Cash on Delivery/Pickup", sub: "Pay when you receive" },
                  ] as const).map((method) => (
                    <button key={method.id} onClick={() => set("paymentMethod", method.id)}
                      className={cn("p-5 rounded-xl border-2 text-left transition-all duration-200",
                        form.paymentMethod === method.id ? "border-current" : "border-border hover:border-muted-foreground"
                      )}
                      style={form.paymentMethod === method.id ? { borderColor: "var(--gold)", backgroundColor: "rgba(184,142,61,0.06)" } : {}}>
                      <div className="flex items-center gap-3 mb-2">
                        <CreditCard className="w-5 h-5" style={{ color: "var(--gold)" }} aria-hidden="true" />
                        <span className="font-semibold text-foreground text-sm">{method.label}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{method.sub}</p>
                    </button>
                  ))}
                </div>

                {form.paymentMethod === "card" && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 p-3 bg-green-50 rounded-xl border border-green-200 text-xs text-green-700">
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Secure payment powered by Stripe — your card details are never stored.
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="card-name">Name on card</label>
                      <input id="card-name" type="text" placeholder="Priya Sharma"
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="card-number">Card number</label>
                      <input id="card-number" type="text" placeholder="4242 4242 4242 4242" maxLength={19}
                        className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="expiry">Expiry</label>
                        <input id="expiry" type="text" placeholder="MM / YY"
                          className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="cvv">CVV</label>
                        <input id="cvv" type="text" placeholder="123" maxLength={4}
                          className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between">
              {step !== "builder" ? (
                <button
                  onClick={() => setStep(step === "payment" ? "details" : "builder")}
                  className="px-6 py-3 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                >
                  Back
                </button>
              ) : <div />}
              <button
                onClick={handleNext}
                disabled={isProcessing}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-white text-sm transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-60"
                style={{ backgroundColor: "var(--gold)" }}
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : step === "payment" ? (
                  <>
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    Place Order — ${totalPrice} CAD
                  </>
                ) : (
                  "Continue"
                )}
              </button>
            </div>
          </div>

          {/* Order summary sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-card rounded-2xl border border-border p-6 sticky top-24 space-y-4">
              <h3 className="font-display text-lg font-bold text-foreground">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Size</span>
                  <span className="font-medium text-foreground capitalize">{form.size}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Flavour</span>
                  <span className="font-medium text-foreground">{form.flavour}</span>
                </div>
                {isPremiumFlavour && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Premium surcharge</span>
                    <span className="font-medium text-foreground">+$5</span>
                  </div>
                )}
                {form.message && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Message</span>
                    <span className="font-medium text-foreground text-right max-w-[140px]">&ldquo;{form.message}&rdquo;</span>
                  </div>
                )}
                {form.deliveryDate && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium text-foreground">{form.deliveryDate}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type</span>
                  <span className="font-medium text-foreground capitalize">{form.deliveryType}</span>
                </div>
                {form.deliveryType === "delivery" && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery fee</span>
                    <span className="font-medium text-foreground">+$10</span>
                  </div>
                )}
              </div>
              <hr className="border-border" />
              <div className="flex justify-between items-center">
                <span className="font-bold text-foreground">Total</span>
                <span className="font-display text-2xl font-bold" style={{ color: "var(--gold)" }}>
                  ${totalPrice} CAD
                </span>
              </div>
              <div className="text-xs text-muted-foreground leading-relaxed p-3 rounded-lg bg-secondary">
                Prices include minimal design. Extra decoration or fondant work is charged additionally.
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  )
}
