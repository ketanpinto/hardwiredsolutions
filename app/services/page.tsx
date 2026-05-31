"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Sun, Home, Wifi, Shield, Zap, Check, ArrowRight } from "lucide-react"

const services = [
  {
    id: "solar",
    icon: <Sun size={32} />,
    title: "Solar Solutions",
    tagline: "Harness the power of the sun",
    description: "Our premium solar installations combine cutting-edge photovoltaic technology with intelligent monitoring systems. We handle everything from site assessment to installation and maintenance, ensuring maximum energy yield and return on investment.",
    features: ["High-efficiency monocrystalline panels", "Smart energy monitoring dashboard", "Battery storage integration", "Net metering setup", "25-year performance warranty", "Government subsidy assistance (PM Surya Ghar)"],
    pricing: "Starting from ₹55,000/kW",
    color: "from-yellow-400 to-amber-500",
    img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&q=80",
  },
  {
    id: "automation",
    icon: <Home size={32} />,
    title: "Home Automation",
    tagline: "Your home, intelligently connected",
    description: "Transform your living space with seamlessly integrated smart systems. From lighting and climate to entertainment and security, control everything with a single tap or voice command. Our solutions adapt to your routines for effortless daily living.",
    features: ["Smart lighting scenes & scheduling", "Automated climate control", "Voice assistant integration (Alexa/Google)", "Motorized curtains & blinds", "Mobile app control from anywhere", "Custom scene programming"],
    pricing: "Custom quotes available",
    color: "from-blue-500 to-cyan-400",
    img: "https://images.unsplash.com/photo-1558002038-1055907df827?w=900&q=80",
  },
  {
    id: "wifi",
    icon: <Wifi size={32} />,
    title: "WiFi Networks",
    tagline: "Zero dead zones, maximum speed",
    description: "Enterprise-grade wireless networks engineered for your space. Whether it's a sprawling villa or a commercial property, our mesh solutions deliver gigabit speeds with flawless coverage to every corner — including outdoors.",
    features: ["Professional site survey & planning", "Enterprise-grade mesh systems", "Gigabit speeds throughout", "Guest network & parental controls", "Network security hardening", "24/7 remote monitoring & support"],
    pricing: "Starting from ₹25,000",
    color: "from-purple-500 to-indigo-400",
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=900&q=80",
  },
  {
    id: "security",
    icon: <Shield size={32} />,
    title: "CCTV Security",
    tagline: "Intelligent protection, always watching",
    description: "Advanced surveillance systems powered by AI analytics. Our 4K cameras with facial recognition, perimeter detection, and instant mobile alerts provide comprehensive security for your home and business around the clock.",
    features: ["4K Ultra-HD cameras", "AI-powered motion & face detection", "Night vision up to 30m", "Cloud & local NVR storage", "Remote live view on mobile", "Weatherproof outdoor cameras (IP67)"],
    pricing: "Starting from ₹15,000",
    color: "from-rose-500 to-orange-400",
    img: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=900&q=80",
  },
  {
    id: "generators",
    icon: <Zap size={32} />,
    title: "Generator Systems",
    tagline: "Power that never stops",
    description: "Reliable backup power solutions for when the grid fails. Our generators feature automatic transfer switches for seamless switchover, fuel-efficient operation, and low-noise performance — from compact residential units to heavy-duty commercial systems.",
    features: ["Automatic start on power failure", "Low-noise, fuel-efficient operation", "Wide range: 1kVA to 100+ kVA", "Weatherproof enclosures", "Regular maintenance packages", "UPS integration for critical loads"],
    pricing: "Starting from ₹45,000",
    color: "from-emerald-500 to-teal-400",
    img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=900&q=80",
  },
]

export default function ServicesPage() {
  useEffect(() => {
    const init = async () => {
      try {
        const gsapModule = await import("gsap")
        const stModule = await import("gsap/ScrollTrigger")
        const gsap = gsapModule.default || gsapModule
        const ScrollTrigger = stModule.ScrollTrigger || stModule.default
        gsap.registerPlugin(ScrollTrigger)

        gsap.utils.toArray<HTMLElement>(".svc-block").forEach((block) => {
          gsap.fromTo(block,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
              scrollTrigger: { trigger: block, start: "top 80%", toggleActions: "play none none none" }
            }
          )
        })

        gsap.utils.toArray<HTMLElement>(".svc-img").forEach((img) => {
          gsap.fromTo(img,
            { scale: 1.1, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1, ease: "power2.out",
              scrollTrigger: { trigger: img, start: "top 85%", toggleActions: "play none none none" }
            }
          )
        })
      } catch {
        document.querySelectorAll(".svc-block, .svc-img").forEach((el) => {
          (el as HTMLElement).style.opacity = "1"
        })
      }
    }
    init()
  }, [])

  return (
    <div className="bg-obsidian">
      {/* Hero Banner */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-mesh-dark opacity-60" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,240,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,240,255,0.01)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-block text-xs font-semibold text-cyan/80 uppercase tracking-[0.2em] mb-4">What We Do</span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-clash font-bold text-white mb-6 tracking-tight">
            Our Services
          </h1>
          <p className="text-lg text-silver max-w-2xl mx-auto">
            Comprehensive technology solutions — from solar energy to smart security. Everything your home or business needs, expertly delivered.
          </p>
        </div>

        <div className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-obsidian to-transparent" />
      </section>

      {/* Service Sections */}
      {services.map((svc, i) => (
        <section
          key={svc.id}
          id={svc.id}
          className="section-padding relative overflow-hidden scroll-mt-24"
        >
          {i > 0 && (
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
          )}

          <div className={`max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>
            {/* Content */}
            <div className={`svc-block opacity-0 ${i % 2 === 1 ? "lg:order-2" : ""}`} style={{ direction: "ltr" }}>
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br ${svc.color}`}>
                <span className="text-white">{svc.icon}</span>
              </div>
              <span className="text-sm text-cyan/70 font-medium uppercase tracking-widest">{svc.tagline}</span>
              <h2 className="text-3xl md:text-4xl font-clash font-bold text-white mt-2 mb-4 tracking-tight">{svc.title}</h2>
              <p className="text-silver leading-relaxed mb-8">{svc.description}</p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {svc.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm text-silver-light/80">
                    <Check size={14} className="text-cyan mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4">
                <span className="text-lg font-clash font-semibold text-cyan">{svc.pricing}</span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-cyan text-obsidian font-semibold rounded-full hover:bg-cyan-300 transition-all duration-300 hover:shadow-glow text-sm"
                >
                  Get Quote <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Image */}
            <div className={`svc-img opacity-0 ${i % 2 === 1 ? "lg:order-1" : ""}`} style={{ direction: "ltr" }}>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src={svc.img}
                  alt={svc.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 to-transparent" />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Bottom CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan/[0.03] to-transparent" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-clash font-bold text-white mb-4 tracking-tight">
            Need a Custom Solution?
          </h2>
          <p className="text-silver mb-8">
            We combine multiple services into integrated packages tailored to your exact needs and budget.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-cyan text-obsidian font-semibold rounded-full hover:bg-cyan-300 transition-all duration-300 hover:shadow-glow-lg text-base"
          >
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
