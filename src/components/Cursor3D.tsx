import { useEffect, useRef } from "react"

interface Vec3 {
  x: number
  y: number
  z: number
}

interface Ripple {
  x: number
  y: number
  radius: number
  alpha: number
}

interface TrailPoint {
  x: number
  y: number
  alpha: number
}

// 3D Isometric Dart / Prism Pointer — sharp tip anchored at origin (0, 0, 0)
const DART_VERTICES: Vec3[] = [
  { x: 0, y: 0, z: 0.4 }, // 0: sharp tip (exact click hotspot)
  { x: 20, y: 12, z: -4 }, // 1: right wing
  { x: 9, y: 14, z: 7 }, // 2: raised central ridge
  { x: 5, y: 23, z: -4 }, // 3: bottom wing
]

const DART_FACES: [number, number, number][] = [
  [0, 1, 2], // upper-right facet
  [0, 2, 3], // lower-left facet
  [1, 3, 2], // back bevel
]

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [tabindex]:not([tabindex="-1"])'

export function Cursor3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!isFinePointer || reducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    document.documentElement.classList.add("custom-cursor")

    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = window.innerWidth
    let height = window.innerHeight

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      width = rect.width || document.documentElement.clientWidth
      height = rect.height || document.documentElement.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    let visible = false
    let hovering = false
    let pressed = false

    let mx = width / 2
    let my = height / 2
    let prevX = mx
    let prevY = my
    let vx = 0
    let vy = 0

    let ringAngle = 0
    let scale = 1

    const ripples: Ripple[] = []
    const trail: TrailPoint[] = []

    const updateHoverAtPoint = (x: number, y: number) => {
      const el = document.elementFromPoint(x, y)
      hovering = Boolean(el?.closest(INTERACTIVE_SELECTOR))
    }

    const onPointerMove = (e: PointerEvent) => {
      visible = true
      mx = e.clientX
      my = e.clientY

      const target = e.target as Element | null
      hovering = Boolean(target?.closest(INTERACTIVE_SELECTOR))

      if (trail.length === 0 || Math.hypot(mx - trail[0].x, my - trail[0].y) > 5) {
        trail.unshift({ x: mx, y: my, alpha: 0.45 })
        if (trail.length > 9) trail.pop()
      }
    }

    const onPointerDown = (e: PointerEvent) => {
      mx = e.clientX
      my = e.clientY
      pressed = true
      ripples.push({ x: mx, y: my, radius: 4, alpha: 0.9 })
    }

    const onPointerUp = () => {
      pressed = false
    }

    const onScroll = () => {
      if (visible) updateHoverAtPoint(mx, my)
    }

    const onPointerLeave = () => {
      visible = false
    }

    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    window.addEventListener("pointerup", onPointerUp, { passive: true })
    window.addEventListener("scroll", onScroll, { passive: true })
    document.addEventListener("mouseleave", onPointerLeave)

    let rafId = 0

    const render = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render)
        return
      }

      ctx.clearRect(0, 0, width, height)

      if (visible) {
        const dx = mx - prevX
        const dy = my - prevY
        prevX = mx
        prevY = my
        vx = vx * 0.72 + dx * 0.28
        vy = vy * 0.72 + dy * 0.28

        const targetScale = pressed ? 0.86 : hovering ? 1.12 : 1
        scale += (targetScale - scale) * 0.22
        ringAngle += hovering ? 0.055 : 0.02

        // Dynamic 3D banking angles around the tip
        const bankY = Math.max(-0.45, Math.min(0.45, -vx * 0.025))
        const bankX = Math.max(-0.4, Math.min(0.4, vy * 0.022))

        // Subtle trailing sparks
        for (let i = trail.length - 1; i >= 0; i--) {
          const pt = trail[i]
          pt.alpha *= 0.84
          if (pt.alpha < 0.03) {
            trail.splice(i, 1)
            continue
          }
          ctx.fillStyle = hovering
            ? `rgba(74, 222, 128, ${(pt.alpha * 0.45).toFixed(3)})`
            : `rgba(56, 189, 248, ${(pt.alpha * 0.35).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(pt.x, pt.y, Math.max(0.7, 2.2 - i * 0.18), 0, Math.PI * 2)
          ctx.fill()
        }

        // Click shockwaves
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i]
          rp.radius += 2.3
          rp.alpha *= 0.89
          if (rp.alpha < 0.04) {
            ripples.splice(i, 1)
            continue
          }
          ctx.strokeStyle = `rgba(74, 222, 128, ${rp.alpha.toFixed(3)})`
          ctx.lineWidth = 1.4
          ctx.beginPath()
          ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2)
          ctx.stroke()
        }

        // Rotating 3D-tilted halo around hotspot on hover
        if (hovering) {
          ctx.save()
          ctx.translate(mx, my)
          ctx.rotate(ringAngle)
          ctx.strokeStyle = "rgba(74, 222, 128, 0.75)"
          ctx.lineWidth = 1.3
          ctx.setLineDash([5, 4])
          ctx.beginPath()
          ctx.ellipse(0, 0, 12, 8.5, 0.35, 0, Math.PI * 2)
          ctx.stroke()
          ctx.restore()
        }

        // Project 3D dart pointer with tip fixed at (mx, my)
        const cosY = Math.cos(bankY)
        const sinY = Math.sin(bankY)
        const cosX = Math.cos(bankX)
        const sinX = Math.sin(bankX)

        const proj = DART_VERTICES.map((v, idx) => {
          if (idx === 0) {
            return { sx: mx, sy: my, z: v.z }
          }
          const x1 = v.x * cosY - v.z * sinY
          const z1 = v.x * sinY + v.z * cosY
          const y2 = v.y * cosX - z1 * sinX
          const z2 = v.y * sinX + z1 * cosX
          const persp = 80 / (80 - z2)
          return {
            sx: mx + x1 * scale * persp,
            sy: my + y2 * scale * persp,
            z: z2,
          }
        })

        // Shaded 3D facets
        const facetStyles = hovering
          ? ["rgba(74, 222, 128, 0.92)", "rgba(16, 185, 129, 0.72)", "rgba(7, 30, 48, 0.9)"]
          : ["rgba(56, 189, 248, 0.92)", "rgba(14, 116, 144, 0.78)", "rgba(7, 30, 48, 0.9)"]

        DART_FACES.forEach(([a, b, c], i) => {
          ctx.beginPath()
          ctx.moveTo(proj[a].sx, proj[a].sy)
          ctx.lineTo(proj[b].sx, proj[b].sy)
          ctx.lineTo(proj[c].sx, proj[c].sy)
          ctx.closePath()
          ctx.fillStyle = facetStyles[i]
          ctx.fill()
          ctx.strokeStyle = hovering ? "rgba(232, 244, 252, 0.85)" : "rgba(232, 244, 252, 0.75)"
          ctx.lineWidth = 1
          ctx.lineJoin = "round"
          ctx.stroke()
        })

        // Glowing hotspot pinpoint right at tip (mx, my)
        ctx.fillStyle = "#e8f4fc"
        ctx.beginPath()
        ctx.arc(mx, my, 1.8, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      document.documentElement.classList.remove("custom-cursor")
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("pointerup", onPointerUp)
      window.removeEventListener("scroll", onScroll)
      document.removeEventListener("mouseleave", onPointerLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ width: "100%", height: "100%" }}
      className="fixed inset-0 w-full h-full z-[200] pointer-events-none"
    />
  )
}
