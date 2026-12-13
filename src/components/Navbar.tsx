import { useEffect, useState } from "react"
import { portfolio } from "../data/portfolio"

interface NavbarProps {
  onOpenPalette: (mode: "palette" | "terminal") => void
}

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)
  const [activeSection, setActiveSection] = useState<string>("")
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 20)

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setScrollPct(maxScroll > 0 ? Math.min(100, Math.round((y / maxScroll) * 100)) : 0)

      const sections = portfolio.nav.links.map((l) => l.href.slice(1))
      let current = ""
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 160) {
          current = `#${id}`
        }
      }
      setActiveSection(current)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg shadow-black/25" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20 py-4 flex items-center justify-between">
        <a href="#top" className="font-mono text-sm text-accent hover:text-green transition-colors">
          {portfolio.nav.brand}
        </a>

        <ul className="hidden md:flex items-center gap-6">
          {portfolio.nav.links.map((link) => {
            const active = activeSection === link.href
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`font-mono text-xs transition-colors uppercase tracking-wider relative py-1 ${
                    active ? "text-accent" : "text-muted hover:text-accent"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-accent to-green" />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenPalette("palette")}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono border border-border text-muted rounded hover:border-accent/50 hover:text-accent transition-colors cursor-pointer"
            title="Open Command Palette (Ctrl+K)"
          >
            <span>⌘K</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenPalette("terminal")}
            className="hidden sm:inline-flex items-center px-2.5 py-1.5 text-xs font-mono border border-border text-muted rounded hover:border-green/50 hover:text-green transition-colors cursor-pointer"
            title="Open Interactive Terminal"
          >
            &gt;_
          </button>
          <a
            href={`mailto:${portfolio.nav.hireMeEmail}`}
            className="hidden sm:inline-flex px-4 py-1.5 text-xs font-mono border border-accent/40 text-accent rounded hover:bg-accent/10 transition-colors"
          >
            hire me
          </a>
          <button
            type="button"
            className="md:hidden p-2 text-muted hover:text-accent"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Dynamic scroll progress laser bar */}
      <div className="h-[2px] w-full bg-border/30">
        <div
          className="h-full bg-gradient-to-r from-accent via-cyan-300 to-green transition-[width] duration-150 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {menuOpen && (
        <div className="md:hidden glass border-t border-border px-6 py-4">
          <ul className="flex flex-col gap-3">
            {portfolio.nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block font-mono text-sm text-muted hover:text-accent py-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${portfolio.nav.hireMeEmail}`}
                className="block font-mono text-sm text-accent py-1"
              >
                hire me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
