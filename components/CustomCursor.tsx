"use client"

import { useEffect, useRef, useState } from "react"

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const outlineRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const posRef = useRef({ x: 0, y: 0, outX: 0, outY: 0 })

  useEffect(() => {
    // Only on non-touch devices
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0
    if (isTouch) return

    document.documentElement.classList.add("cursor-custom")
    let rafId: number

    const onMouseMove = (e: MouseEvent) => {
      posRef.current.x = e.clientX
      posRef.current.y = e.clientY
      if (!visible) setVisible(true)
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`
        dotRef.current.style.top = `${e.clientY}px`
      }
    }

    const onMouseEnter = () => setVisible(true)
    const onMouseLeave = () => setVisible(false)

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest("a, button, input, textarea, [data-cursor], label, [role='button'], .cursor-pointer")) {
        setHovering(true)
      }
    }
    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest("a, button, input, textarea, [data-cursor], label, [role='button'], .cursor-pointer")) {
        setHovering(false)
      }
    }

    const animate = () => {
      const { x, y } = posRef.current
      posRef.current.outX += (x - posRef.current.outX) * 0.12
      posRef.current.outY += (y - posRef.current.outY) * 0.12
      if (outlineRef.current) {
        outlineRef.current.style.left = `${posRef.current.outX}px`
        outlineRef.current.style.top = `${posRef.current.outY}px`
      }
      rafId = requestAnimationFrame(animate)
    }

    document.addEventListener("mousemove", onMouseMove)
    document.addEventListener("mouseenter", onMouseEnter)
    document.addEventListener("mouseleave", onMouseLeave)
    document.addEventListener("mouseover", onMouseOver)
    document.addEventListener("mouseout", onMouseOut)
    rafId = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseenter", onMouseEnter)
      document.removeEventListener("mouseleave", onMouseLeave)
      document.removeEventListener("mouseover", onMouseOver)
      document.removeEventListener("mouseout", onMouseOut)
      cancelAnimationFrame(rafId)
      document.documentElement.classList.remove("cursor-custom")
    }
  }, [visible])

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.3s, transform 0.15s",
          transform: `translate(-50%, -50%) scale(${hovering ? 0 : 1})`,
        }}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-cyan shadow-glow" />
      </div>
      {/* Outline follower */}
      <div
        ref={outlineRef}
        className="fixed pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.3s, width 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), height 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)",
          width: hovering ? "48px" : "36px",
          height: hovering ? "48px" : "36px",
        }}
      >
        <div
          className="w-full h-full rounded-full border border-cyan/40"
          style={{
            background: hovering ? "rgba(0, 240, 255, 0.06)" : "transparent",
            transition: "background 0.4s",
          }}
        />
      </div>
    </>
  )
}
