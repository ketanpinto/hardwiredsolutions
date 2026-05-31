"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Sun, Home, Wifi, Shield, Zap, ArrowRight, Check } from "lucide-react"

interface ServiceData {
  id: string
  icon: React.ReactNode
  title: string
  tagline: string
  desc: string
  href: string
  color: string
  accentColor: string
  features: string[]
  img: string
}

const servicesData: ServiceData[] = [
  {
    id: "solar",
    icon: <Sun size={24} />,
    title: "SOLAR ENERGY",
    tagline: "SUSTAINABLE POWER SOLUTIONS",
    desc: "Cut your electricity bills down to near-zero with intelligent solar energy systems tailored for premium residential villas and commercial enterprises in Goa.",
    href: "/services#solar",
    color: "from-yellow-400 to-amber-500",
    accentColor: "#00F0FF",
    features: [
      "High-efficiency monocrystalline solar panels",
      "PM Surya Ghar subsidy integration & processing",
      "25-Year performance & product warranty"
    ],
    img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&q=80",
  },
  {
    id: "automation",
    icon: <Home size={24} />,
    title: "HOME AUTOMATE",
    tagline: "INTELLIGENT BUILDING SYSTEMS",
    desc: "Experience ultimate luxury. Automate lighting, climate, security, and entertainment into one elegant, cohesive ecosystem responsive to your touch and voice.",
    href: "/services#automation",
    color: "from-blue-500 to-cyan-400",
    accentColor: "#3b82f6",
    features: [
      "Smart lighting scenes and automatic scheduling",
      "Voice assistant (Alexa/Siri) integration",
      "Unified mobile app dashboard control"
    ],
    img: "https://images.unsplash.com/photo-1558002038-1055907df827?w=900&q=80",
  },
  {
    id: "wifi",
    icon: <Wifi size={24} />,
    title: "WIFI NETWORKS",
    tagline: "ENTERPRISE-GRADE CONNECTIVITY",
    desc: "Say goodbye to connectivity issues. High-performance mesh WiFi networks engineered to deliver gigabit speeds seamlessly across your entire property.",
    href: "/services#wifi",
    color: "from-purple-500 to-indigo-400",
    accentColor: "#a855f7",
    features: [
      "Flawless mesh coverage (zero dead zones)",
      "Isolated secure guest network controls",
      "Proactive 24/7 remote monitoring support"
    ],
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=900&q=80",
  },
  {
    id: "security",
    icon: <Shield size={24} />,
    title: "CCTV SECURITY",
    tagline: "INTELLIGENT SURVEILLANCE",
    desc: "Protect what matters most. Ultra high-definition 4K surveillance systems featuring active AI threat classification and real-time smart phone alerts.",
    href: "/services#security",
    color: "from-rose-500 to-orange-400",
    accentColor: "#f43f5e",
    features: [
      "4K crystal-clear day & night feeds",
      "AI human and vehicle classification filters",
      "Secure 24/7 offsite cloud backup"
    ],
    img: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=900&q=80",
  },
  {
    id: "generators",
    icon: <Zap size={24} />,
    title: "GENERATORS",
    tagline: "AUTOMATED BACKUP POWER",
    desc: "Goa's grid can be unpredictable. Continuous heavy-duty diesel generator sets keep your backup electricity fully automated, clean, and silent.",
    href: "/services#generators",
    color: "from-emerald-500 to-teal-400",
    accentColor: "#10b981",
    features: [
      "Automatic transfer switch (starts in seconds)",
      "Soundproof silent weatherproof canopies",
      "Clean sinusoidal voltage for smart devices"
    ],
    img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=900&q=80",
  }
]

export default function ServicesBoard() {
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const [scrambleText, setScrambleText] = useState("")
  const scrambleIntervalRef = useRef<any>(null)

  // Split-flap airport boarding board mechanical text scrambling effect
  const runSplitFlap = (targetWord: string) => {
    if (scrambleIntervalRef.current) clearInterval(scrambleIntervalRef.current)
    let iteration = 0
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ "

    scrambleIntervalRef.current = setInterval(() => {
      setScrambleText(() => {
        return targetWord
          .split("")
          .map((char, index) => {
            if (char === " ") return " "
            if (index < iteration) {
              return targetWord[index]
            }
            return chars[Math.floor(Math.random() * chars.length)]
          })
          .join("")
      })

      if (iteration >= targetWord.length) {
        clearInterval(scrambleIntervalRef.current)
      }
      iteration += 1/2
    }, 45)
  }

  useEffect(() => {
    runSplitFlap(servicesData[activeIndex].title)
  }, [activeIndex])

  useEffect(() => {
    const initScrollTrigger = async () => {
      try {
        const gsapModule = await import("gsap")
        const stModule = await import("gsap/ScrollTrigger")
        const gsap = gsapModule.default || gsapModule
        const ScrollTrigger = stModule.ScrollTrigger || stModule.default
        gsap.registerPlugin(ScrollTrigger)

        if (!containerRef.current || !pinRef.current) return

        ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top top",
          end: "+=350%",
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress
            const index = Math.min(
              servicesData.length - 1,
              Math.floor(progress * servicesData.length)
            )
            setActiveIndex(index)
          }
        })
      } catch (e) {
        console.error("ScrollTrigger init failed", e)
      }
    }
    initScrollTrigger()
  }, [])

  const currentService = servicesData[activeIndex]

  return (
    <div ref={containerRef} className="relative w-full min-h-screen bg-obsidian text-white overflow-hidden">
      <div ref={pinRef} className="w-full h-screen flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 py-20 relative">
        
        {/* Syncing colored background glow */}
        <div 
          className="absolute inset-0 bg-radial-gradient opacity-10 transition-all duration-1000 blur-[150px] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, ${currentService.accentColor} 0%, transparent 60%)`
          }}
        />

        {/* Airport Flight Board split-flap vertical lines overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.008)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-10" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center relative z-20">
          
          {/* LEFT COLUMN: Clean typography and interactive board */}
          <div className="lg:col-span-6 flex flex-col items-start text-left w-full">
            
            {/* Header tracker: e.g. 01 / 05 */}
            <div className="flex items-center gap-3 mb-5">
              <span className="text-cyan font-mono text-sm tracking-widest font-semibold">
                0{activeIndex + 1}
              </span>
              <span className="h-px w-8 bg-white/20" />
              <span className="text-silver/50 font-mono text-sm tracking-widest">
                05
              </span>
            </div>

            {/* Glowing Tagline */}
            <span className="text-[10px] sm:text-xs font-semibold text-cyan tracking-[0.25em] uppercase mb-4 block">
              {currentService.tagline}
            </span>

            {/* Central Solid Airport Departure Board Display (Guarantees zero clipping) */}
            <div className="mb-6 w-full max-w-full">
              <div className="relative inline-flex items-center justify-start py-3 px-6 md:py-4 md:px-8 bg-obsidian-light/95 border border-white/10 rounded-2xl shadow-[inset_0_2px_8px_rgba(0,0,0,0.8),0_1px_2px_rgba(255,255,255,0.05)] overflow-hidden min-h-[56px] sm:min-h-[72px]">
                {/* Horizontal dividing mechanical line */}
                <span className="absolute top-1/2 left-0 right-0 h-[1.5px] bg-black/60 z-20 pointer-events-none" />
                
                {/* Board text scrambler */}
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-mono font-bold tracking-[0.18em] text-cyan relative z-10 select-none uppercase leading-none">
                  {scrambleText}
                </h2>
              </div>
            </div>

            {/* Description */}
            <p className="text-silver/80 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
              {currentService.desc}
            </p>

            {/* Bullet features - seamlessly morphs inside the container */}
            <ul className="space-y-3 mb-8 w-full max-w-xl">
              {currentService.features.map((feat, idx) => (
                <li 
                  key={`${activeIndex}-${idx}`}
                  className="flex items-start gap-3 text-sm text-silver-light/80 animate-fade-in"
                >
                  <span className="w-5 h-5 rounded-full bg-cyan/10 border border-cyan/30 flex items-center justify-center text-cyan mt-0.5 flex-shrink-0">
                    <Check size={12} />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {/* Action button */}
            <Link
              href={currentService.href}
              className="group inline-flex items-center gap-2 px-8 py-3.5 bg-cyan text-obsidian font-semibold rounded-full hover:bg-cyan-300 transition-all duration-300 hover:shadow-glow text-sm"
            >
              Explore {currentService.title.toLowerCase()}
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* RIGHT COLUMN: Majestic seamless rounded mock canvas image */}
          <div className="lg:col-span-6 w-full flex justify-center items-center">
            <div className="relative w-full aspect-[4/3] max-w-lg rounded-3xl overflow-hidden border border-white/[0.06] shadow-card-hover group">
              
              {/* Inner content key transitions seamlessly */}
              <div 
                key={activeIndex} 
                className="animate-fade-in absolute inset-0 w-full h-full"
              >
                <img 
                  src={currentService.img} 
                  alt={currentService.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 scale-100 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Visual glassmorphic blur bottom overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                
                {/* Tech specifications box inside visual canvas */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl glass-light border border-white/[0.08] backdrop-blur-md flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${currentService.color} text-white`}>
                      {currentService.icon}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white tracking-wider uppercase font-clash">{currentService.title}</div>
                      <div className="text-[10px] text-silver-light/60 mt-0.5 tracking-widest uppercase">Verified Integration</div>
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan animate-ping" />
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Airport Flight Status dots indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-5 z-20">
          {servicesData.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActiveIndex(idx)}
              className="flex flex-col items-center gap-1 group"
            >
              <div 
                className={`h-1 rounded-full transition-all duration-500 ${
                  activeIndex === idx ? "w-8 bg-cyan shadow-glow" : "w-2 bg-white/20 group-hover:bg-white/40"
                }`}
              />
              <span className={`text-[9px] font-mono tracking-widest uppercase transition-colors ${
                activeIndex === idx ? "text-cyan" : "text-white/30 group-hover:text-white/60"
              }`}>
                0{idx + 1}
              </span>
            </button>
          ))}
        </div>

      </div>
    </div>
  )
}
