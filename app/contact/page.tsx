"use client"

import { useRef, useState, useEffect } from "react"
import emailjs from "@emailjs/browser"
import { Phone, Mail, MapPin, ArrowRight, Check } from "lucide-react"

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return
    setStatus("sending")

    emailjs
      .sendForm("service_lnadbn7", "template_tuk8rfi", formRef.current, "Gbqy2leJf67TVfjeS")
      .then(
        () => {
          setStatus("success")
          formRef.current?.reset()
          setTimeout(() => setStatus("idle"), 5000)
        },
        (error) => {
          setStatus("error")
          console.error(error)
          setTimeout(() => setStatus("idle"), 4000)
        }
      )
  }

  useEffect(() => {
    const init = async () => {
      try {
        const gsapModule = await import("gsap")
        const stModule = await import("gsap/ScrollTrigger")
        const gsap = gsapModule.default || gsapModule
        const ScrollTrigger = stModule.ScrollTrigger || stModule.default
        gsap.registerPlugin(ScrollTrigger)

        gsap.fromTo(".contact-left", { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" })
        gsap.fromTo(".contact-right", { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power3.out" })
      } catch {
        document.querySelectorAll(".contact-left, .contact-right").forEach((el) => {
          (el as HTMLElement).style.opacity = "1"
        })
      }
    }
    init()
  }, [])

  const contactInfo = [
    { icon: <Phone size={20} />, label: "Phone", value: "+91 7620856522", href: "tel:+917620856522" },
    { icon: <Mail size={20} />, label: "Email", value: "Hardwiredsolutions99@gmail.com", href: "mailto:Hardwiredsolutions99@gmail.com" },
    { icon: <MapPin size={20} />, label: "Address", value: "H.No.413, Salem, Salvador Do Mundo, North Goa 403101" },
  ]

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero */}
      <section className="relative pt-40 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-mesh-dark opacity-60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-block text-xs font-semibold text-cyan/80 uppercase tracking-[0.2em] mb-4">Get In Touch</span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-clash font-bold text-white mb-6 tracking-tight">
            Contact Us
          </h1>
          <p className="text-lg text-silver max-w-2xl mx-auto">
            Ready to transform your space? Let&apos;s discuss your project and create something extraordinary.
          </p>
        </div>
        <div className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-obsidian to-transparent" />
      </section>

      {/* Contact Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* Left - Info */}
          <div className="lg:col-span-2 contact-left opacity-0">
            <h2 className="text-3xl md:text-4xl font-clash font-bold text-white mb-3 tracking-tight">
              Let&apos;s Power<br />
              <span className="text-gradient-cyan">Your Future.</span>
            </h2>
            <p className="text-silver mb-10 leading-relaxed">
              Whether you need solar panels, smart home automation, security cameras, WiFi networks, or generator systems — we&apos;ve got you covered.
            </p>

            <div className="space-y-6">
              {contactInfo.map((c, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-surface-100 border border-white/[0.06] flex items-center justify-center text-cyan flex-shrink-0 group-hover:bg-cyan/10 group-hover:border-cyan/20 transition-all duration-300">
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-[11px] text-silver/60 uppercase tracking-[0.2em] mb-1 font-medium">{c.label}</div>
                    {c.href ? (
                      <a href={c.href} className="text-white font-medium hover:text-cyan transition-colors text-sm">{c.value}</a>
                    ) : (
                      <span className="text-white font-medium text-sm">{c.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Business hours */}
            <div className="mt-10 p-5 rounded-xl border border-white/[0.04] bg-surface-50">
              <h4 className="text-xs font-semibold text-white uppercase tracking-[0.15em] mb-3">Business Hours</h4>
              <div className="space-y-2 text-sm text-silver">
                <div className="flex justify-between"><span>Monday – Saturday</span><span className="text-white">9:00 AM – 7:00 PM</span></div>
                <div className="flex justify-between"><span>Sunday</span><span className="text-silver/50">Closed</span></div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="lg:col-span-3 contact-right opacity-0">
            <div className="relative">
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-cyan/20 via-transparent to-cyan/10 blur-sm" />
              <div className="relative glass rounded-2xl p-6 md:p-8 lg:p-10 border border-cyan/10">
                {/* Top accent */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-cyan via-cyan/50 to-transparent rounded-t-2xl" />

                <h3 className="text-xl font-clash font-semibold text-white mb-8">Send us a Message</h3>

                <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <FloatingInput name="first_name" label="First Name" required />
                    <FloatingInput name="last_name" label="Last Name" required />
                  </div>
                  <FloatingInput name="email" label="Email Address" type="email" required />
                  <FloatingInput name="phone" label="Phone Number" type="tel" />
                  <div className="relative">
                    <textarea
                      name="message"
                      rows={4}
                      placeholder=" "
                      required
                      className="floating-label-input peer w-full bg-transparent border-b border-white/10 focus:border-cyan text-white text-sm pt-6 pb-2 px-0 outline-none resize-none transition-colors duration-300 placeholder-transparent"
                    />
                    <label className="floating-label absolute left-0 top-4 text-sm text-silver pointer-events-none transition-all duration-300 origin-left">
                      Your Message
                    </label>
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={status === "sending" || status === "success"}
                    className={`w-full py-4 rounded-xl font-semibold text-sm transition-all duration-500 flex items-center justify-center gap-2 ${
                      status === "success"
                        ? "bg-emerald-500 text-white"
                        : status === "sending"
                        ? "bg-cyan/50 text-obsidian cursor-wait"
                        : "bg-cyan text-obsidian hover:bg-cyan-300 hover:shadow-glow active:scale-[0.99]"
                    }`}
                  >
                    {status === "sending" && (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                        Sending...
                      </>
                    )}
                    {status === "success" && (
                      <>
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 100, strokeDashoffset: 100, animation: "draw-check 0.5s ease forwards" }}>
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Message Sent!
                      </>
                    )}
                    {status === "error" && "Failed — Please Try Again"}
                    {status === "idle" && (
                      <>Send Message <ArrowRight size={14} /></>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function FloatingInput({ name, label, type = "text", required }: { name: string; label: string; type?: string; required?: boolean }) {
  return (
    <div className="relative">
      <input
        type={type}
        name={name}
        placeholder=" "
        required={required}
        className="floating-label-input peer w-full bg-transparent border-b border-white/10 focus:border-cyan text-white text-sm pt-6 pb-2 px-0 outline-none transition-colors duration-300 placeholder-transparent"
      />
      <label className="floating-label absolute left-0 top-4 text-sm text-silver pointer-events-none transition-all duration-300 origin-left">
        {label}
      </label>
    </div>
  )
}
