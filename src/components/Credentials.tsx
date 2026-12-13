import { portfolio } from "../data/portfolio"
import { ScrollReveal } from "./ScrollReveal"
import { SectionLabel } from "./SectionLabel"

export function Credentials() {
  const { credentials } = portfolio

  return (
    <section className="section-padding border-t border-border">
      <ScrollReveal>
        <SectionLabel number="05" label="Credentials" />
        <h2 className="text-2xl md:text-3xl font-semibold mb-8">{credentials.heading}</h2>

        <ul className="space-y-3">
          {credentials.items.map((item, i) => (
            <li
              key={i}
              className="glass rounded-lg px-4 py-3 flex gap-3 text-muted leading-relaxed hover:border-accent/40 hover:text-text hover:translate-x-1 transition-all"
            >
              <span className="text-accent font-mono shrink-0">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  )
}
