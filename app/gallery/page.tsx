"use client"

import { useState, useEffect } from "react"

const categories = ["All", "Solar", "Automation", "Security", "WiFi", "Generators"]

const projects = [
  // Actual Solar Installations (Category: Solar)
  { img: "/solar pics/solar_1.jpg", title: "Villa Solar Array", location: "Panjim, Goa", category: "Solar", span: "col-span-2 row-span-2" },
  { img: "/solar pics/solar_2.jpg", title: "Premium Residential Solar", location: "Candolim, Goa", category: "Solar", span: "col-span-1 row-span-1" },
  { img: "/solar pics/solar_3.jpg", title: "On-Grid Solar System", location: "Verna, Goa", category: "Solar", span: "col-span-1 row-span-1" },
  { img: "/solar pics/solar_4.jpg", title: "Commercial Roof Array", location: "Verna, Goa", category: "Solar", span: "col-span-2 row-span-1" },
  { img: "/solar pics/solar_5.jpg", title: "Rooftop Panel Setup", location: "Margao, Goa", category: "Solar", span: "col-span-1 row-span-1" },
  { img: "/solar pics/solar_6.jpg", title: "Solar Net Metering Goa", location: "Mapusa, Goa", category: "Solar", span: "col-span-1 row-span-2" },
  { img: "/solar pics/solar_7.jpg", title: "Monocrystalline Panels", location: "Salvador Do Mundo, Goa", category: "Solar", span: "col-span-1 row-span-1" },
  { img: "/solar pics/solar_8.jpg", title: "Solar Inverter Station", location: "Dona Paula, Goa", category: "Solar", span: "col-span-1 row-span-1" },
  { img: "/solar pics/solar_9.jpg", title: "High-Efficiency Solar Array", location: "Vasco, Goa", category: "Solar", span: "col-span-2 row-span-1" },
  { img: "/solar pics/solar_10.jpg", title: "Off-Grid Solar Battery Setup", location: "Panjim, Goa", category: "Solar", span: "col-span-1 row-span-1" },

  // Premium Placeholders for Other Services (Categories: Automation, Security, WiFi, Generators)
  { img: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80", title: "Smart Living Room Console", location: "Candolim, Goa", category: "Automation", span: "col-span-1 row-span-1" },
  { img: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&q=80", title: "Perimeter CCTV Security", location: "Margao, Goa", category: "Security", span: "col-span-1 row-span-1" },
  { img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80", title: "Enterprise Mesh WiFi Network", location: "Panjim, Goa", category: "WiFi", span: "col-span-1 row-span-1" },
  { img: "https://images.unsplash.com/photo-1585503418537-88331351ad99?w=800&q=80", title: "Smart Home Automation Hub", location: "Dona Paula, Goa", category: "Automation", span: "col-span-1 row-span-2" },
  { img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80", title: "Automatic Generator System", location: "Mapusa, Goa", category: "Generators", span: "col-span-1 row-span-1" },
  { img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", title: "Integrated Smart Office", location: "Panjim, Goa", category: "Automation", span: "col-span-2 row-span-1" },
  { img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80", title: "Corporate Wireless Network", location: "Vasco, Goa", category: "WiFi", span: "col-span-1 row-span-1" },
]

export default function GalleryPage() {
  const [filter, setFilter] = useState("All")

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter)

  useEffect(() => {
    const init = async () => {
      try {
        const gsapModule = await import("gsap")
        const stModule = await import("gsap/ScrollTrigger")
        const gsap = gsapModule.default || gsapModule
        const ScrollTrigger = stModule.ScrollTrigger || stModule.default
        gsap.registerPlugin(ScrollTrigger)

        gsap.utils.toArray<HTMLElement>(".gallery-tile").forEach((tile, i) => {
          gsap.fromTo(tile,
            { scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.6, delay: i * 0.08,
              ease: "power2.out",
              scrollTrigger: { trigger: tile, start: "top 90%", toggleActions: "play none none none" }
            }
          )
        })
      } catch {
        document.querySelectorAll(".gallery-tile").forEach((el) => {
          (el as HTMLElement).style.opacity = "1"
        })
      }
    }
    init()
  }, [filter])

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero */}
      <section className="relative pt-40 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-mesh-dark opacity-60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-block text-xs font-semibold text-cyan/80 uppercase tracking-[0.2em] mb-4">Portfolio</span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-clash font-bold text-white mb-6 tracking-tight">
            Our Gallery
          </h1>
          <p className="text-lg text-silver max-w-2xl mx-auto">
            Browse our recent installations across Goa — solar arrays, smart homes, security systems, and more.
          </p>
        </div>
        <div className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-obsidian to-transparent" />
      </section>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                filter === cat
                  ? "bg-cyan text-obsidian border-cyan"
                  : "bg-transparent text-silver border-white/10 hover:border-cyan/30 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[160px] md:auto-rows-[200px]">
          {filtered.map((project, i) => (
            <div
              key={`${project.title}-${filter}`}
              className={`gallery-tile ${project.span} relative rounded-2xl overflow-hidden group cursor-pointer opacity-0`}
            >
              <img
                src={project.img}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-obsidian/30 group-hover:bg-obsidian/60 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <h3 className="text-base font-clash font-semibold text-white">{project.title}</h3>
              </div>
              {/* Category badge */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-obsidian/60 backdrop-blur-sm border border-white/10 text-[10px] text-white/70 font-medium uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {project.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
