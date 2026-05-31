"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import CountUp from "react-countup"
import SolarCalculator from "@/components/SolarCalculator"
import ServicesBoard from "@/components/ServicesBoard"
import { ChevronRight, Users, Award, Star, Clock, ArrowRight } from "lucide-react"

const HeroGlobe = dynamic(() => import("@/components/HeroGlobe"), { ssr: false })

const stats = [
  { icon: <Users size={22} />, number: 200, suffix: "+", label: "Happy Clients", color: "text-blue-400" },
  { icon: <Award size={22} />, number: 300, suffix: "+", label: "Projects Done", color: "text-cyan" },
  { icon: <Star size={22} />, number: 5, label: "Avg Rating", color: "text-yellow-400", decimals: 1 },
  { icon: <Clock size={22} />, number: 24, suffix: "/7", label: "Support", color: "text-emerald-400" },
]

const galleryItems = [
  { img: "/solar pics/solar_1.jpg", label: "Premium Residential Solar", span: "col-span-2 row-span-2" },
  { img: "/solar pics/solar_2.jpg", label: "On-Grid Solar System", span: "col-span-1 row-span-1" },
  { img: "/solar pics/solar_3.jpg", label: "Solar Net Metering Goa", span: "col-span-1 row-span-1" },
  { img: "/solar pics/solar_4.jpg", label: "High-Efficiency Monocrystalline Panels", span: "col-span-2 row-span-1" },
]

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const initAnimations = async () => {
      try {
        const gsapModule = await import("gsap")
        const stModule = await import("gsap/ScrollTrigger")
        const gsap = gsapModule.default || gsapModule
        const ScrollTrigger = stModule.ScrollTrigger || stModule.default
        gsap.registerPlugin(ScrollTrigger)

        // Animate stat counters
        gsap.utils.toArray<HTMLElement>(".stat-item").forEach((item, i) => {
          gsap.fromTo(item,
            { y: 20, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 0.6, delay: i * 0.1,
              ease: "power2.out",
              scrollTrigger: { trigger: item, start: "top 90%", toggleActions: "play none none none" }
            }
          )
        })

        // Animate bento tiles
        gsap.utils.toArray<HTMLElement>(".bento-tile").forEach((tile, i) => {
          gsap.fromTo(tile,
            { scale: 0.92, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.7, delay: i * 0.12,
              ease: "power2.out",
              scrollTrigger: { trigger: tile, start: "top 85%", toggleActions: "play none none none" }
            }
          )
        })

        // Calculator section
        const calcSection = document.querySelector(".calc-section")
        if (calcSection) {
          gsap.fromTo(calcSection,
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: "power3.out",
              scrollTrigger: { trigger: calcSection, start: "top 80%", toggleActions: "play none none none" }
            }
          )
        }

        // Section headers
        gsap.utils.toArray<HTMLElement>(".section-reveal").forEach((el) => {
          gsap.fromTo(el,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" }
            }
          )
        })
      } catch (e) {
        // GSAP not available, make everything visible
        document.querySelectorAll(".stat-item, .bento-tile, .calc-section, .section-reveal").forEach((el) => {
          (el as HTMLElement).style.opacity = "1"
        })
      }
    }
    initAnimations()
  }, [])

  return (
    <div className="bg-obsidian">
      {/* ═══════════ HERO ═══════════ */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden keep-white">
        {/* Hero Background Image */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none opacity-30 z-0" 
          style={{ backgroundImage: "url('/hero-bg.jpg')" }} 
        />

        {/* Three.js Globe - Hidden for now */}
        {/* <HeroGlobe /> */}

        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,10,12,0.95)_85%)] z-[1]" />

        {/* Grid texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,240,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,240,255,0.015)_1px,transparent_1px)] bg-[size:60px_60px] z-[1] pointer-events-none" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm mb-8 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan" />
            </span>
            <span className="text-xs font-medium text-silver-light tracking-widest uppercase">Smart Technology Solutions</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-clash font-bold text-white mb-6 leading-[1.05] tracking-tight opacity-0 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <span className="block text-gradient-white">Future-Proof</span>
            <span className="block text-gradient-cyan">Your World<span className="text-cyan">.</span></span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-silver-light/60 max-w-2xl mx-auto mb-10 leading-relaxed opacity-0 animate-fade-up font-light" style={{ animationDelay: "0.4s" }}>
            Solar energy, smart automation, enterprise WiFi, intelligent security, and backup power — all expertly integrated under one roof.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <a
              href="#calculator"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-cyan text-obsidian font-semibold rounded-full hover:bg-cyan-300 transition-all duration-300 hover:shadow-glow-lg hover:scale-[1.03] active:scale-[0.98] text-base"
            >
              Calculate Your Savings
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/10 text-white font-medium rounded-full hover:border-cyan/30 hover:bg-white/[0.03] transition-all duration-300 text-base"
            >
              Explore Services
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-0 animate-fade-up" style={{ animationDelay: "1s" }}>
          <span className="text-[10px] text-silver/40 uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-white/10 flex justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-cyan/60 animate-bounce" />
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-obsidian to-transparent z-[2] pointer-events-none" />
      </section>

      {/* ═══════════ DYNAMIC SERVICES BOARD ═══════════ */}
      <section id="services" className="relative scroll-mt-20">
        <ServicesBoard />
      </section>

      {/* ═══════════ CALCULATOR ═══════════ */}
      <section id="calculator" className="section-padding relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan/10 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan/[0.04] rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-3xl mx-auto calc-section opacity-0">
          <div className="text-center mb-12 section-reveal">
            <span className="inline-block text-xs font-semibold text-cyan/80 uppercase tracking-[0.2em] mb-4">Interactive Tool</span>
            <h2 className="text-4xl md:text-5xl font-clash font-bold text-white mb-4 tracking-tight">
              How Much Can You Save?
            </h2>
            <p className="text-silver">Drag the slider to see your potential savings with solar energy</p>
          </div>
          <SolarCalculator />
        </div>
      </section>

      {/* ═══════════ STATS ═══════════ */}
      <section className="relative py-20 border-y border-white/[0.04] overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,240,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,240,255,0.015)_1px,transparent_1px)] bg-[size:80px_80px]" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x md:divide-white/[0.04]">
            {stats.map((s, i) => (
              <div key={i} className="stat-item flex flex-col items-center text-center px-4 opacity-0">
                <div className={`mb-3 p-2.5 rounded-full bg-white/[0.03] border border-white/[0.06] ${s.color}`}>
                  {s.icon}
                </div>
                <div className="text-3xl md:text-5xl font-clash font-bold text-white mb-1 tracking-tighter">
                  <CountUp start={0} end={s.number} duration={3} decimals={s.decimals || 0} enableScrollSpy scrollSpyOnce />
                  {s.suffix && <span className="text-2xl md:text-4xl text-silver ml-0.5">{s.suffix}</span>}
                </div>
                <span className="text-[11px] text-silver/60 uppercase tracking-[0.2em] font-medium">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ BENTO GALLERY TEASER ═══════════ */}
      <section className="section-padding relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 section-reveal">
            <span className="inline-block text-xs font-semibold text-cyan/80 uppercase tracking-[0.2em] mb-4">Our Work</span>
            <h2 className="text-4xl md:text-5xl font-clash font-bold text-white mb-4 tracking-tight">
              Featured Projects
            </h2>
            <p className="text-silver">A glimpse into our recent installations and integrations</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[200px]">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className={`bento-tile ${item.span} relative rounded-2xl overflow-hidden group cursor-pointer opacity-0`}
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-obsidian/40 group-hover:bg-obsidian/60 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-sm font-clash font-medium text-white">{item.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 px-6 py-3 border border-white/10 rounded-full text-sm font-medium text-white hover:border-cyan/30 hover:bg-white/[0.02] transition-all duration-300"
            >
              View Full Gallery
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ CTA BANNER ═══════════ */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan/[0.06] via-transparent to-cyan/[0.06]" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan/20 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan/20 to-transparent" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-clash font-bold text-white mb-6 tracking-tight section-reveal">
            Ready to Transform Your Space?
          </h2>
          <p className="text-silver text-lg mb-8 max-w-2xl mx-auto section-reveal">
            Get a free consultation and customized quote for your home or business.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-cyan text-obsidian font-semibold rounded-full hover:bg-cyan-300 transition-all duration-300 hover:shadow-glow-lg hover:scale-[1.03] text-base section-reveal"
          >
            Get Your Free Quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
