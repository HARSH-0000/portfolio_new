import { portfolio } from "../data/portfolio"
import { ScrollReveal } from "./ScrollReveal"
import { SectionLabel } from "./SectionLabel"
import { Tilt3D } from "./Tilt3D"

export function Skills() {
  const { skills } = portfolio

  return (
    <section id="skills" className="section-padding border-t border-border">
      <ScrollReveal>
        <SectionLabel number="04" label="Skills" />
        <h2 className="text-2xl md:text-3xl font-semibold mb-12">{skills.heading}</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.groups.map((group, i) => (
            <Tilt3D key={group.label} maxTilt={6} scale={1.012} className="rounded-lg">
              <div className="glass rounded-lg p-6 h-full">
                <h3 className="font-mono text-xs text-accent mb-4 depth-layer">
                  0{i + 1}/{group.label}
                </h3>
                <div className="flex flex-wrap gap-2 depth-layer">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm border border-border bg-bg/50 rounded font-mono text-text hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent hover:shadow-[0_6px_18px_-6px_rgba(56,189,248,0.4)] transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Tilt3D>
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}
