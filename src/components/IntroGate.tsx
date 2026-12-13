import { useCallback, useEffect, useState, type PointerEvent } from "react"
import { portfolio } from "../data/portfolio"

interface IntroGateProps {
  onEnter: () => void
}

export function IntroGate({ onEnter }: IntroGateProps) {
  const [leaving, setLeaving] = useState(false)
  const [imgError, setImgError] = useState(false)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const { hero } = portfolio

  const handleEnter = useCallback(() => {
    if (leaving) return
    setLeaving(true)
    onEnter()
  }, [leaving, onEnter])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        handleEnter()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [handleEnter])

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(pointer: fine)").matches) return
    const px = e.clientX / window.innerWidth - 0.5
    const py = e.clientY / window.innerHeight - 0.5
    setTilt({
      rx: Number((-py * 16).toFixed(2)),
      ry: Number((px * 16).toFixed(2)),
    })
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`fixed inset-0 z-[100] bg-bg flex flex-col items-center justify-center text-center px-6 transition-opacity duration-500 overflow-hidden ${
        leaving ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* corner grids */}
      <div className="absolute top-0 left-0 w-[36rem] h-[36rem] bg-grid-tl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[36rem] h-[36rem] bg-grid-br pointer-events-none" />

      {/* 3D Interactive Avatar Stage */}
      <div
        className="relative mb-10 transition-transform duration-200 ease-out pointer-events-none"
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Outer rotating 3D orbital ring */}
        <div
          aria-hidden="true"
          className="absolute -inset-5 rounded-full border border-dashed border-accent/35 animate-spin-slow pointer-events-none"
          style={{ transform: "translateZ(-16px) rotateX(62deg)" }}
        />
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-full border border-green/25 pointer-events-none"
          style={{ transform: "translateZ(-8px) rotateY(48deg)" }}
        />

        {!imgError ? (
          <img
            src="/profile.png"
            alt={hero.name}
            onError={() => setImgError(true)}
            style={{ transform: "translateZ(24px)" }}
            className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover object-[center_20%] border-2 border-accent/60 shadow-[0_0_70px_-10px_rgba(56,189,248,0.55)]"
          />
        ) : (
          <div
            style={{ transform: "translateZ(24px)" }}
            className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-accent/60 bg-surface flex items-center justify-center shadow-[0_0_70px_-10px_rgba(56,189,248,0.55)]"
          >
            <span className="text-4xl md:text-5xl font-bold text-gradient font-mono">HS</span>
          </div>
        )}
      </div>

      <h1
        className="text-4xl md:text-6xl font-bold mb-4 pointer-events-none"
        style={{
          transform: `perspective(900px) rotateX(${(tilt.rx * 0.35).toFixed(2)}deg) rotateY(${(tilt.ry * 0.35).toFixed(2)}deg)`,
        }}
      >
        <span className="text-gradient">{hero.name}</span>
      </h1>

      <p className="font-mono text-xs md:text-sm text-muted mb-10 pointer-events-none">
        {hero.title}
      </p>

      <button
        type="button"
        onClick={handleEnter}
        className="relative z-20 px-8 py-3 bg-accent text-surface font-mono text-sm rounded hover:bg-accent/90 hover:shadow-[0_0_30px_-4px_rgba(56,189,248,0.65)] active:scale-95 transition-all cursor-pointer"
      >
        enter workspace →
      </button>
    </div>
  )
}
