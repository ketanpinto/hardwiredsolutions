"use client"

import { useEffect, useRef } from "react"

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<any>(null)

  useEffect(() => {
    let lenis: any
    let rafId: number

    const init = async () => {
      const Lenis = (await import("lenis")).default

      // Disable on low-end mobile
      const isMobile = window.matchMedia("(max-width: 768px)").matches
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

      if (prefersReducedMotion) return

      lenis = new Lenis({
        duration: isMobile ? 0.8 : 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        touchMultiplier: 1.5,
        infinite: false,
      })

      lenisRef.current = lenis

      // Sync with GSAP ScrollTrigger if loaded
      try {
        const gsapModule = await import("gsap")
        const scrollTriggerModule = await import("gsap/ScrollTrigger")
        const gsap = gsapModule.default || gsapModule
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger || scrollTriggerModule.default
        if (ScrollTrigger) {
          gsap.registerPlugin(ScrollTrigger)
          lenis.on("scroll", ScrollTrigger.update)
          gsap.ticker.add((time: number) => { lenis.raf(time * 1000) })
          gsap.ticker.lagSmoothing(0)
        }
      } catch {
        // GSAP not available, use RAF fallback
        const raf = (time: number) => {
          lenis.raf(time)
          rafId = requestAnimationFrame(raf)
        }
        rafId = requestAnimationFrame(raf)
      }
    }

    init()

    return () => {
      if (lenis) lenis.destroy()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return <>{children}</>
}
