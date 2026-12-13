import { useState } from "react"
import { portfolio, type PipelineStageDetail } from "../data/portfolio"
import { Tilt3D } from "./Tilt3D"

const FLOW_PATH = "M 56 132 C 120 62, 170 58, 230 62 C 290 66, 340 132, 404 132"

const nodes: { id: PipelineStageDetail["id"]; x: number; y: number; labelY: number }[] = [
  { id: "data", x: 56, y: 132, labelY: 168 },
  { id: "model", x: 230, y: 62, labelY: 100 },
  { id: "deploy", x: 404, y: 132, labelY: 168 },
]

function PipelineViz() {
  const [activeId, setActiveId] = useState<PipelineStageDetail["id"]>("model")
  const activeStage =
    portfolio.pipelineStages.find((s) => s.id === activeId) ?? portfolio.pipelineStages[0]

  return (
    <Tilt3D maxTilt={6} scale={1.01} className="rounded-lg w-full max-w-lg animate-float-3d">
      <div className="glass rounded-lg p-6 font-mono text-sm w-full relative overflow-hidden">
      {/* soft top glow */}
      <div
        className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 h-44 w-72 rounded-full"
        style={{ background: "radial-gradient(ellipse at center, rgba(56,189,248,0.14), transparent 65%)" }}
      />

      <div className="relative flex items-center justify-between mb-2">
        <span className="text-muted tracking-widest uppercase text-xs">ml_pipeline.yaml</span>
        <span className="flex items-center gap-1.5 text-accent uppercase tracking-widest text-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot" />
          interactive
        </span>
      </div>

      <svg viewBox="0 0 460 195" className="relative w-full">
        <defs>
          <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#2dd4bf" />
          </linearGradient>
        </defs>

        {/* grid ticks */}
        {[100, 140, 180, 280, 320, 360].map((x) => (
          <line
            key={x}
            x1={x}
            y1={150}
            x2={x}
            y2={157}
            stroke="#38bdf8"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
        ))}

        {/* flowing pipeline path */}
        <path
          id="ml-flow"
          d={FLOW_PATH}
          fill="none"
          stroke="url(#flowGrad)"
          strokeWidth="1.5"
          strokeDasharray="5 7"
          className="animate-dash-flow"
          strokeLinecap="round"
        />

        {/* moving pulse — glow halo + core dot */}
        <circle r="10" fill="#38bdf8" opacity="0.35">
          <animateMotion dur="3s" repeatCount="indefinite" calcMode="paced">
            <mpath href="#ml-flow" />
          </animateMotion>
        </circle>
        <circle r="5" fill="#38bdf8">
          <animateMotion dur="3s" repeatCount="indefinite" calcMode="paced">
            <mpath href="#ml-flow" />
          </animateMotion>
        </circle>

        {/* clickable stage nodes */}
        {nodes.map((node) => {
          const active = node.id === activeId
          return (
            <g
              key={node.id}
              onClick={() => setActiveId(node.id)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${node.id} pipeline stage`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  setActiveId(node.id)
                }
              }}
            >
              {active && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="25"
                  fill="none"
                  stroke="#4ade80"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                />
              )}
              <circle
                cx={node.x}
                cy={node.y}
                r="19"
                fill={active ? "#0c2f4d" : "#071e30"}
                stroke={active ? "#4ade80" : "#38bdf8"}
                strokeWidth={active ? "2" : "1.5"}
              />
              <circle
                cx={node.x}
                cy={node.y}
                r="4.5"
                fill={active ? "#4ade80" : "#38bdf8"}
                opacity="0.95"
              />
              <text
                x={node.x}
                y={node.labelY}
                textAnchor="middle"
                fill={active ? "#e8f4fc" : "#8fb3cc"}
                fontSize="13"
                fontFamily="inherit"
              >
                {node.id}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="relative grid grid-cols-3 gap-2 mt-2">
        {portfolio.pipelineStages.map((stage) => {
          const active = stage.id === activeId
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveId(stage.id)}
              className={`text-center py-2.5 px-1 rounded border uppercase tracking-wider text-[10px] transition-colors cursor-pointer ${
                active
                  ? "border-green/50 bg-green/10 text-green"
                  : "border-border bg-bg/50 text-muted hover:border-accent/40 hover:text-text"
              }`}
            >
              {stage.stepLabel}
            </button>
          )
        })}
      </div>

      {/* Active stage telemetry card */}
      <div className="relative mt-4 rounded border border-border bg-bg/70 p-3.5 text-xs space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-accent font-medium">{activeStage.title}</span>
          <span className="text-[10px] text-muted shrink-0">{activeStage.projectRef}</span>
        </div>

        <p className="font-sans text-xs text-muted leading-relaxed">{activeStage.summary}</p>

        <div className="grid grid-cols-3 gap-2">
          {activeStage.metrics.map((m) => (
            <div key={m.label} className="rounded border border-border/80 bg-surface/40 px-2 py-1.5">
              <div className="text-[9px] text-muted uppercase">{m.label}</div>
              <div className="text-[11px] text-text mt-0.5">{m.value}</div>
            </div>
          ))}
        </div>

        <pre className="rounded bg-surface/60 border border-border/70 p-2.5 text-[11px] text-green/90 overflow-x-auto leading-relaxed">
          {activeStage.snippet}
        </pre>
      </div>
      </div>
    </Tilt3D>
  )
}

export default PipelineViz
