import { useEffect, useRef } from "react"

interface Node3D {
  x: number
  y: number
  z: number
  vx: number
  vy: number
  vz: number
  radius: number
  accent: boolean
}

const NODE_COUNT = 78
const DEPTH = 900
const FOV = 520
const CONNECT_DIST = 190

export function BackgroundFX() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const nodes: Node3D[] = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: (Math.random() - 0.5) * width * 1.4,
      y: (Math.random() - 0.5) * height * 1.4,
      z: Math.random() * DEPTH,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      vz: (Math.random() - 0.5) * 0.45,
      radius: 1.2 + Math.random() * 1.8,
      accent: i % 4 === 0,
    }))

    let targetMouseX = 0
    let targetMouseY = 0
    let mouseX = 0
    let mouseY = 0
    let lastScrollY = window.scrollY
    let scrollVelocity = 0

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / width - 0.5) * 2
      targetMouseY = (e.clientY / height - 0.5) * 2
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX - 240}px, ${e.clientY - 240}px, 0)`
      }
    }

    const onScroll = () => {
      const current = window.scrollY
      scrollVelocity += (current - lastScrollY) * 0.25
      lastScrollY = current
    }

    window.addEventListener("resize", onResize)
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("scroll", onScroll, { passive: true })

    let rafId = 0
    let angle = 0

    const draw = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw)
        return
      }

      mouseX += (targetMouseX - mouseX) * 0.06
      mouseY += (targetMouseY - mouseY) * 0.06
      scrollVelocity *= 0.9

      if (!reducedMotion) {
        angle += 0.0014
      }

      ctx.clearRect(0, 0, width, height)

      // Subtle 3D perspective floor grid at bottom
      const horizonY = height * 0.62 - mouseY * 28
      ctx.save()
      ctx.strokeStyle = "rgba(56, 189, 248, 0.065)"
      ctx.lineWidth = 1
      const lines = 12
      for (let i = -lines; i <= lines; i++) {
        const bottomX = width / 2 + i * (width / 8) - mouseX * 120
        const topX = width / 2 + i * 28 - mouseX * 24
        ctx.beginPath()
        ctx.moveTo(topX, horizonY)
        ctx.lineTo(bottomX, height)
        ctx.stroke()
      }
      for (let r = 1; r <= 7; r++) {
        const t = (r / 7) ** 1.8
        const y = horizonY + (height - horizonY) * t
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }
      ctx.restore()

      const cosA = Math.cos(angle + mouseX * 0.22)
      const sinA = Math.sin(angle + mouseX * 0.22)
      const cosB = Math.cos(mouseY * 0.16)
      const sinB = Math.sin(mouseY * 0.16)

      const projected: { sx: number; sy: number; scale: number; node: Node3D }[] = []

      for (const n of nodes) {
        if (!reducedMotion) {
          n.x += n.vx
          n.y += n.vy
          n.z += n.vz - scrollVelocity * 0.35

          const boundX = width * 0.8
          const boundY = height * 0.8
          if (n.x > boundX) n.x = -boundX
          if (n.x < -boundX) n.x = boundX
          if (n.y > boundY) n.y = -boundY
          if (n.y < -boundY) n.y = boundY
          if (n.z > DEPTH) n.z -= DEPTH
          if (n.z < 10) n.z += DEPTH
        }

        // Rotate around Y and X axes relative to depth center
        const dz = n.z - DEPTH * 0.45
        const rx = n.x * cosA - dz * sinA
        const rz1 = n.x * sinA + dz * cosA
        const ry = n.y * cosB - rz1 * sinB
        const rz = n.y * sinB + rz1 * cosB + DEPTH * 0.45

        if (rz <= 20) continue

        const scale = FOV / (FOV + rz)
        const sx = width / 2 + rx * scale - mouseX * 36 * scale
        const sy = height / 2 + ry * scale - mouseY * 28 * scale

        projected.push({ sx, sy, scale, node: n })
      }

      // Draw 3D neural links
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i]
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j]
          const dx = a.sx - b.sx
          const dy = a.sy - b.sy
          const dist = Math.hypot(dx, dy)
          if (dist < CONNECT_DIST * ((a.scale + b.scale) * 0.55)) {
            const alpha = (1 - dist / CONNECT_DIST) * 0.22 * Math.min(a.scale, b.scale) * 1.4
            ctx.strokeStyle =
              a.node.accent || b.node.accent
                ? `rgba(74, 222, 128, ${alpha.toFixed(3)})`
                : `rgba(56, 189, 248, ${alpha.toFixed(3)})`
            ctx.lineWidth = Math.max(0.5, Math.min(a.scale, b.scale) * 1.2)
            ctx.beginPath()
            ctx.moveTo(a.sx, a.sy)
            ctx.lineTo(b.sx, b.sy)
            ctx.stroke()
          }
        }
      }

      // Draw 3D nodes
      for (const p of projected) {
        const r = Math.max(0.7, p.node.radius * p.scale * 1.65)
        const alpha = Math.min(0.85, p.scale * 1.05)
        ctx.fillStyle = p.node.accent
          ? `rgba(74, 222, 128, ${alpha.toFixed(3)})`
          : `rgba(56, 189, 248, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* 3D projected neural lattice & perspective floor */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Interactive cursor spotlight */}
      <div
        ref={glowRef}
        className="hidden md:block absolute top-0 left-0 w-[480px] h-[480px] rounded-full transition-transform duration-150 ease-out"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.11) 0%, rgba(74,222,128,0.04) 40%, transparent 70%)",
        }}
      />

      {/* Ambient corner blobs for depth */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      {/* Soft vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 48%, rgba(2,10,20,0.62) 100%)",
        }}
      />
    </div>
  )
}
