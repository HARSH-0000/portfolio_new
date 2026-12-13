import { useRef, useState, type PointerEvent, type ReactNode } from "react"

interface Tilt3DProps {
  children: ReactNode
  className?: string
  maxTilt?: number
  scale?: number
}

export function Tilt3D({
  children,
  className = "",
  maxTilt = 8,
  scale = 1.015,
}: Tilt3DProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
  )
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 })

  const canTilt = () => {
    if (typeof window === "undefined") return false
    return (
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!canTilt() || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    const rotateY = (px - 0.5) * maxTilt * 2
    const rotateX = (0.5 - py) * maxTilt * 2

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
    )
    setGlare({ x: px * 100, y: py * 100, opacity: 1 })
  }

  const handlePointerLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)")
    setGlare((prev) => ({ ...prev, opacity: 0 }))
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform,
        transformStyle: "preserve-3d",
      }}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {/* Dynamic specular glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle 260px at ${glare.x}% ${glare.y}%, rgba(56, 189, 248, 0.16), rgba(74, 222, 128, 0.05) 45%, transparent 75%)`,
        }}
      />
      {children}
    </div>
  )
}
