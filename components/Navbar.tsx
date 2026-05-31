"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false) }, [pathname])

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  return (
    <>
      <header
        className="absolute top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-5xl bg-white/[0.02] backdrop-blur-md border border-white/[0.04] py-4 px-6 md:px-8 rounded-full"
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan/20 rounded-lg blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img
                src="/hardwired.jpg"
                alt="Hardwired Solutions"
                className="h-9 w-9 rounded-lg relative z-10 ring-1 ring-white/10"
              />
            </div>
            <span className="flex flex-col leading-[1.15] font-clash font-semibold tracking-tight">
              <span className="text-white text-base md:text-lg">Hardwired</span>
              <span className="text-silver-light/70 text-[11px] md:text-xs tracking-[0.15em]">Solutions</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${pathname === link.href
                  ? "text-cyan"
                  : "text-silver-light/70 hover:text-white"
                  }`}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan shadow-glow" />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-obsidian bg-cyan rounded-full hover:bg-cyan-300 transition-all duration-300 hover:shadow-glow-lg hover:scale-[1.03] active:scale-[0.98]"
          >
            Get a Quote
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors"
            aria-label="Toggle menu"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span
                className={`block h-[1.5px] bg-white rounded-full transition-all duration-300 origin-center ${mobileOpen ? "rotate-45 translate-y-[3.75px]" : ""
                  }`}
              />
              <span
                className={`block h-[1.5px] bg-white rounded-full transition-all duration-300 origin-center ${mobileOpen ? "-rotate-45 -translate-y-[3.75px]" : ""
                  }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 md:hidden ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
      >
        <div className="absolute inset-0 bg-obsidian/95 backdrop-blur-2xl" />
        <nav className="relative z-10 flex flex-col items-center justify-center h-full gap-2">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`text-3xl font-clash font-semibold tracking-tight py-3 transition-all duration-500 ${pathname === link.href ? "text-cyan" : "text-white/60 hover:text-white"
                }`}
              style={{
                transitionDelay: mobileOpen ? `${i * 80}ms` : "0ms",
                transform: mobileOpen ? "translateY(0)" : "translateY(20px)",
                opacity: mobileOpen ? 1 : 0,
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-8 px-8 py-3.5 text-lg font-semibold text-obsidian bg-cyan rounded-full hover:bg-cyan-300 transition-all duration-300"
            style={{
              transitionDelay: mobileOpen ? `${navLinks.length * 80}ms` : "0ms",
              transform: mobileOpen ? "translateY(0)" : "translateY(20px)",
              opacity: mobileOpen ? 1 : 0,
            }}
          >
            Get a Quote
          </Link>
        </nav>
      </div>
    </>
  )
}

