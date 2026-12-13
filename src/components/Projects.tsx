import { useEffect, useState } from "react"
import { portfolio, type ProjectItem } from "../data/portfolio"
import { ScrollReveal } from "./ScrollReveal"
import { SectionLabel } from "./SectionLabel"
import { Tilt3D } from "./Tilt3D"

function ProjectCard({
  project,
  onInspect,
}: {
  project: ProjectItem
  onInspect: (project: ProjectItem) => void
}) {
  return (
    <Tilt3D maxTilt={7} scale={1.018} className="rounded-lg h-full">
      <article className="glass rounded-lg p-6 h-full flex flex-col justify-between group hover:border-accent/45 transition-colors">
        <div className="depth-layer">
          <div className="mb-2">
            <span className="font-mono text-xs text-accent">{project.category}</span>
          </div>

          <h3 className="text-xl font-semibold mb-3 group-hover:text-accent transition-colors">
            {project.title}
          </h3>

          <p className="text-muted text-sm leading-relaxed mb-4">{project.description}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {project.metrics.map((metric) => (
              <span
                key={metric}
                className="px-2.5 py-0.5 text-[11px] font-mono rounded bg-accent/10 border border-accent/25 text-accent"
              >
                {metric}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-xs font-mono border border-border rounded text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border/60 font-mono text-xs depth-layer">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="text-accent hover:text-green transition-colors cursor-pointer"
          >
            architecture &amp; tradeoffs →
          </button>

          <div className="flex items-center gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-text transition-colors"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </article>
    </Tilt3D>
  )
}

function ArchitectureModal({
  project,
  onClose,
}: {
  project: ProjectItem
  onClose: () => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} architecture`}
      onClick={onClose}
    >
      <div
        className="glass bg-bg/95 rounded-xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 md:p-8 shadow-2xl border border-accent/30"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className="font-mono text-xs text-accent">{project.category}</span>
            <h3 className="text-xl md:text-2xl font-bold text-text mt-1">{project.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 font-mono text-xs border border-border rounded text-muted hover:text-text hover:border-accent/50 cursor-pointer"
            aria-label="Close architecture dialog"
          >
            esc
          </button>
        </div>

        <p className="text-muted text-sm leading-relaxed mb-6">{project.description}</p>

        <div className="mb-6">
          <div className="font-mono text-xs text-muted uppercase tracking-wider mb-3">
            data_flow_pipeline
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {project.architecture.pipeline.map((step, idx) => (
              <div key={step} className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded border border-border bg-surface/80 font-mono text-xs text-text">
                  <span className="text-accent mr-1.5">0{idx + 1}</span>
                  {step}
                </span>
                {idx < project.architecture.pipeline.length - 1 && (
                  <span className="font-mono text-accent text-xs">→</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6 rounded-lg border border-accent/25 bg-accent/5 p-4">
          <div className="font-mono text-xs text-accent uppercase tracking-wider mb-1.5">
            engineering_tradeoff
          </div>
          <p className="text-sm text-text/90 leading-relaxed">{project.architecture.tradeoffs}</p>
        </div>

        <div className="mb-6">
          <div className="font-mono text-xs text-muted uppercase tracking-wider mb-2.5">
            key_implementation_details
          </div>
          <ul className="space-y-2">
            {project.architecture.highlights.map((bullet) => (
              <li key={bullet} className="text-sm text-muted leading-relaxed flex gap-2">
                <span className="text-accent shrink-0 font-mono">→</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-[11px] font-mono border border-border rounded text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-3 font-mono text-xs">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 border border-border rounded text-text hover:border-accent/50 transition-colors"
            >
              View Repo ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  const { projects } = portfolio
  const [showArchive, setShowArchive] = useState(false)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const featured = projects.items.filter((p) => p.featured)
  const archive = projects.items.filter((p) => !p.featured)

  return (
    <section id="projects" className="section-padding border-t border-border">
      <ScrollReveal>
        <SectionLabel number="03" label="Featured Projects" />
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <h2 className="text-2xl md:text-3xl font-semibold">{projects.heading}</h2>
          <span className="font-mono text-xs text-muted">
            Click <span className="text-accent">architecture &amp; tradeoffs</span> on any card to inspect the system design.
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} onInspect={setSelectedProject} />
          ))}
        </div>

        {archive.length > 0 && (
          <div className="mt-8">
            <button
              type="button"
              onClick={() => setShowArchive((prev) => !prev)}
              className="px-4 py-2 font-mono text-xs border border-border rounded text-muted hover:text-accent hover:border-accent/50 transition-colors cursor-pointer"
            >
              {showArchive
                ? `− Hide additional projects (${archive.length})`
                : `+ Explore ${archive.length} more projects (MCP, K8s RAG, Neuroscan, Medical RAG)`}
            </button>

            {showArchive && (
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                {archive.map((project) => (
                  <ProjectCard key={project.id} project={project} onInspect={setSelectedProject} />
                ))}
              </div>
            )}
          </div>
        )}
      </ScrollReveal>

      {selectedProject && (
        <ArchitectureModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  )
}
