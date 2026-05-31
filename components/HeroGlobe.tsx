"use client"

import { useEffect, useRef } from "react"

export default function HeroGlobe() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!containerRef.current) return
    let renderer: any, rafId: number, cleanupFn: (() => void) | undefined

    const init = async () => {
      const THREE = await import("three")
      const container = containerRef.current
      if (!container) return

      const w = container.clientWidth
      const h = container.clientHeight
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100)
      camera.position.z = 5

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: window.innerWidth > 768, powerPreference: "low-power" })
      renderer.setSize(w, h)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      container.appendChild(renderer.domElement)

      const detail = window.innerWidth > 768 ? 3 : 2
      const geometry = new THREE.IcosahedronGeometry(1.8, detail)
      const edges = new THREE.EdgesGeometry(geometry)
      const lineMat = new THREE.LineBasicMaterial({ color: 0x00F0FF, transparent: true, opacity: 0.15 })
      const globe = new THREE.LineSegments(edges, lineMat)
      scene.add(globe)

      const posArr = geometry.attributes.position.array
      const unique: number[] = []
      const seen = new Set<string>()
      for (let i = 0; i < posArr.length; i += 3) {
        const k = `${posArr[i].toFixed(3)},${posArr[i+1].toFixed(3)},${posArr[i+2].toFixed(3)}`
        if (!seen.has(k)) { seen.add(k); unique.push(posArr[i], posArr[i+1], posArr[i+2]) }
      }
      const pGeo = new THREE.BufferGeometry()
      pGeo.setAttribute("position", new THREE.Float32BufferAttribute(unique, 3))
      const pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x00F0FF, size: 0.025, transparent: true, opacity: 0.6, sizeAttenuation: true }))
      scene.add(pts)

      const glowMat = new THREE.MeshBasicMaterial({ color: 0x00F0FF, transparent: true, opacity: 0.02 })
      scene.add(new THREE.Mesh(new THREE.SphereGeometry(1.75, 32, 32), glowMat))

      const onMouse = (e: MouseEvent) => {
        mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
        mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2
      }
      window.addEventListener("mousemove", onMouse, { passive: true })

      const animate = () => {
        globe.rotation.y += 0.002; globe.rotation.x += 0.0005
        pts.rotation.y = globe.rotation.y; pts.rotation.x = globe.rotation.x
        camera.position.x += (mouseRef.current.x * 0.3 - camera.position.x) * 0.02
        camera.position.y += (-mouseRef.current.y * 0.3 - camera.position.y) * 0.02
        camera.lookAt(0, 0, 0)
        renderer.render(scene, camera)
        rafId = requestAnimationFrame(animate)
      }
      animate()

      const onResize = () => {
        if (!container) return
        camera.aspect = container.clientWidth / container.clientHeight
        camera.updateProjectionMatrix()
        renderer.setSize(container.clientWidth, container.clientHeight)
      }
      window.addEventListener("resize", onResize)

      cleanupFn = () => {
        window.removeEventListener("mousemove", onMouse)
        window.removeEventListener("resize", onResize)
      }
    }

    init()
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      cleanupFn?.()
      if (renderer && containerRef.current) {
        try { containerRef.current.removeChild(renderer.domElement) } catch {}
        renderer.dispose()
      }
    }
  }, [])

  return <div ref={containerRef} className="absolute inset-0 z-0 opacity-60" aria-hidden="true" />
}
