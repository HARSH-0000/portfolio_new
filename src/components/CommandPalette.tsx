import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react"
import { portfolio } from "../data/portfolio"

interface CommandPaletteProps {
  mode: "palette" | "terminal"
  onModeChange: (mode: "palette" | "terminal") => void
  onClose: () => void
}

interface PaletteCommand {
  id: string
  label: string
  hint: string
  group: "Navigate" | "Tools" | "Links"
  run: () => void
}

interface TerminalEntry {
  id: number
  command: string
  lines: string[]
}

const WELCOME_LINES = [
  "harsh.dev shell v2.0 — type `help` to list commands.",
  "Try: `whoami`, `ls projects`, `leetcode`, `cat stack`, `open resume`.",
]

export function CommandPalette({ mode, onModeChange, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const [copied, setCopied] = useState(false)

  const [termInput, setTermInput] = useState("")
  const [termHistory, setTermHistory] = useState<TerminalEntry[]>([
    { id: 0, command: "boot --profile harsh", lines: WELCOME_LINES },
  ])
  const [cmdHistory, setCmdHistory] = useState<string[]>([])
  const [historyCursor, setHistoryCursor] = useState(-1)

  const paletteInputRef = useRef<HTMLInputElement>(null)
  const termInputRef = useRef<HTMLInputElement>(null)
  const termEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = setTimeout(() => {
      if (mode === "palette") paletteInputRef.current?.focus()
      else termInputRef.current?.focus()
    }, 20)
    return () => clearTimeout(t)
  }, [mode])

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [termHistory])

  const jumpTo = useCallback(
    (href: string) => {
      onClose()
      const target = document.querySelector(href)
      target?.scrollIntoView({ behavior: "smooth" })
    },
    [onClose],
  )

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(portfolio.contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${portfolio.contact.email}`
    }
  }, [])

  const commands: PaletteCommand[] = useMemo(
    () => [
      {
        id: "switch-cli",
        label: "Open Interactive Terminal (CLI Mode)",
        hint: ">_ shell",
        group: "Tools",
        run: () => onModeChange("terminal"),
      },
      {
        id: "copy-email",
        label: copied ? "Copied email to clipboard!" : `Copy Email (${portfolio.contact.email})`,
        hint: "clipboard",
        group: "Tools",
        run: () => {
          void copyEmail()
        },
      },
      {
        id: "open-resume",
        label: "Open Updated Résumé (Harsh_SharmaResume.pdf)",
        hint: "/Harsh_SharmaResume.pdf",
        group: "Links",
        run: () => {
          window.open(portfolio.hero.cta.resume, "_blank", "noopener,noreferrer")
          onClose()
        },
      },
      {
        id: "nav-projects",
        label: "Jump to Flagship Projects",
        hint: "#projects",
        group: "Navigate",
        run: () => jumpTo("#projects"),
      },
      {
        id: "nav-experience",
        label: "Jump to Experience (Zidio Development)",
        hint: "#experience",
        group: "Navigate",
        run: () => jumpTo("#experience"),
      },
      {
        id: "nav-skills",
        label: "Jump to Technical Stack",
        hint: "#skills",
        group: "Navigate",
        run: () => jumpTo("#skills"),
      },
      {
        id: "nav-about",
        label: "Jump to About",
        hint: "#about",
        group: "Navigate",
        run: () => jumpTo("#about"),
      },
      {
        id: "nav-contact",
        label: "Jump to Contact",
        hint: "#contact",
        group: "Navigate",
        run: () => jumpTo("#contact"),
      },
      {
        id: "open-github",
        label: "Open GitHub (HARSH-0000)",
        hint: "external",
        group: "Links",
        run: () => {
          window.open(portfolio.hero.github, "_blank", "noopener,noreferrer")
          onClose()
        },
      },
      {
        id: "open-linkedin",
        label: "Open LinkedIn (harsh-sharma4131)",
        hint: "external",
        group: "Links",
        run: () => {
          window.open(portfolio.hero.linkedin, "_blank", "noopener,noreferrer")
          onClose()
        },
      },
      {
        id: "open-leetcode",
        label: "Open LeetCode (Inferr · 207 solved)",
        hint: "external",
        group: "Links",
        run: () => {
          window.open(portfolio.hero.leetcode, "_blank", "noopener,noreferrer")
          onClose()
        },
      },
    ],
    [copied, copyEmail, jumpTo, onClose, onModeChange],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q),
    )
  }, [commands, query])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
        return
      }
      if (mode !== "palette") return
      if (e.key === "ArrowDown") {
        e.preventDefault()
        setActiveIndex((i) => (filtered.length === 0 ? 0 : (i + 1) % filtered.length))
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setActiveIndex((i) =>
          filtered.length === 0 ? 0 : (i - 1 + filtered.length) % filtered.length,
        )
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault()
        filtered[activeIndex].run()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [mode, filtered, activeIndex, onClose])

  const executeTerminalCommand = (raw: string) => {
    const cmd = raw.trim()
    if (!cmd) return

    const lower = cmd.toLowerCase()
    setCmdHistory((prev) => [cmd, ...prev])
    setHistoryCursor(-1)

    if (lower === "clear") {
      setTermHistory([])
      return
    }

    if (lower === "exit" || lower === "quit") {
      onClose()
      return
    }

    let lines: string[] = []

    if (lower === "help") {
      lines = [
        "Available commands:",
        "  whoami           — summary, college, CGPA & focus areas",
        "  ls projects      — flagship & archive AI/ML repositories",
        "  cat experience   — Data Scientist internship @ Zidio",
        "  cat stack        — grouped technical skills",
        "  leetcode         — live-synced DSA stats for Inferr",
        "  open <target>    — resume | github | linkedin | leetcode",
        "  goto <section>   — about | experience | projects | skills | contact",
        "  clear | exit     — clear terminal or close drawer",
      ]
    } else if (lower === "whoami") {
      lines = [
        `${portfolio.hero.name} — ${portfolio.hero.title}`,
        `Location : ${portfolio.hero.location}`,
        `Education: B.Tech AI & ML, GHRCE Pune (2023–2027) · CGPA 8.6/10`,
        `Status   : Looking for 6-month AI/ML internship · Available immediately`,
        `Focus    : LangGraph Multi-Agent Systems, Corrective RAG, PEFT/LoRA, FastAPI, Docker, AWS`,
      ]
    } else if (lower === "ls projects" || lower === "projects") {
      lines = portfolio.projects.items.map(
        (p, idx) =>
          `[${idx + 1}] ${p.title} (${p.metrics.join(" · ")}) — ${p.github.replace("https://", "")}`,
      )
    } else if (lower === "cat experience" || lower === "experience") {
      const exp = portfolio.experience.items[0]
      lines = [
        `${exp.title} @ ${exp.company} (${exp.period} · ${exp.type})`,
        ...exp.bullets.map((b) => `  • ${b}`),
      ]
    } else if (lower === "cat stack" || lower === "skills") {
      lines = portfolio.skills.groups.map((g) => `${g.label}: ${g.items.join(", ")}`)
    } else if (lower === "leetcode") {
      lines = [
        "LeetCode Handle: Inferr (https://leetcode.com/u/Inferr/)",
        "Solved         : 207 problems (113 Easy · 90 Medium · 4 Hard)",
        "Badge          : 50 Days Badge 2026",
      ]
    } else if (lower.startsWith("open ")) {
      const target = lower.replace("open ", "").trim()
      const map: Record<string, string> = {
        resume: portfolio.hero.cta.resume,
        github: portfolio.hero.github,
        linkedin: portfolio.hero.linkedin,
        leetcode: portfolio.hero.leetcode,
      }
      if (map[target]) {
        window.open(map[target], "_blank", "noopener,noreferrer")
        lines = [`Opened ${target} -> ${map[target]}`]
      } else {
        lines = [`Unknown target '${target}'. Try: open resume | github | linkedin | leetcode`]
      }
    } else if (lower.startsWith("goto ")) {
      const sec = lower.replace("goto ", "").trim()
      const valid = ["about", "experience", "projects", "skills", "contact"]
      if (valid.includes(sec)) {
        jumpTo(`#${sec}`)
        return
      }
      lines = [`Unknown section '${sec}'. Try: ${valid.join(", ")}`]
    } else {
      lines = [`command not found: ${cmd}. Type \`help\` for available commands.`]
    }

    setTermHistory((prev) => [...prev, { id: Date.now(), command: cmd, lines }])
  }

  const handleTermSubmit = (e: FormEvent) => {
    e.preventDefault()
    executeTerminalCommand(termInput)
    setTermInput("")
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette and terminal"
      onClick={onClose}
    >
      <div
        className="glass bg-bg/95 rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl border border-accent/35"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-surface/60 font-mono text-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onModeChange("palette")}
              className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                mode === "palette"
                  ? "bg-accent/20 text-accent border border-accent/40"
                  : "text-muted hover:text-text"
              }`}
            >
              ⌘K Palette
            </button>
            <button
              type="button"
              onClick={() => onModeChange("terminal")}
              className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                mode === "terminal"
                  ? "bg-green/15 text-green border border-green/40"
                  : "text-muted hover:text-text"
              }`}
            >
              &gt;_ Terminal
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-muted hover:text-text px-2 py-0.5 border border-border rounded cursor-pointer"
          >
            esc
          </button>
        </div>

        {mode === "palette" ? (
          <div>
            <div className="px-4 py-3 border-b border-border">
              <input
                ref={paletteInputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActiveIndex(0)
                }}
                placeholder="Type a command, section, or link..."
                className="w-full bg-transparent text-sm text-text placeholder:text-muted/60 focus:outline-none font-mono"
              />
            </div>

            <ul className="max-h-80 overflow-y-auto divide-y divide-border/40">
              {filtered.length === 0 ? (
                <li className="px-4 py-6 text-center font-mono text-xs text-muted">
                  No matching commands. Try switching to Terminal mode.
                </li>
              ) : (
                filtered.map((cmd, idx) => (
                  <li key={cmd.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={cmd.run}
                      className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                        idx === activeIndex ? "bg-accent/15 text-text" : "text-muted hover:text-text"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded border border-border text-accent shrink-0">
                          {cmd.group}
                        </span>
                        <span className="text-sm truncate">{cmd.label}</span>
                      </div>
                      <span className="font-mono text-xs text-muted shrink-0">{cmd.hint}</span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        ) : (
          <div className="p-4 font-mono text-xs bg-bg/95">
            <div className="h-72 overflow-y-auto space-y-3 pr-1 mb-3">
              {termHistory.map((entry) => (
                <div key={entry.id}>
                  <div className="text-accent">
                    <span className="text-green">guest@harsh.dev</span>:~$ {entry.command}
                  </div>
                  <div className="mt-1 space-y-0.5 text-muted whitespace-pre-wrap">
                    {entry.lines.map((line, idx) => (
                      <div key={idx}>{line}</div>
                    ))}
                  </div>
                </div>
              ))}
              <div ref={termEndRef} />
            </div>

            <form
              onSubmit={handleTermSubmit}
              className="flex items-center gap-2 pt-2.5 border-t border-border"
            >
              <span className="text-green shrink-0">guest@harsh.dev:~$</span>
              <input
                ref={termInputRef}
                type="text"
                value={termInput}
                onChange={(e) => setTermInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowUp" && cmdHistory.length > 0) {
                    e.preventDefault()
                    const next = Math.min(cmdHistory.length - 1, historyCursor + 1)
                    setHistoryCursor(next)
                    setTermInput(cmdHistory[next])
                  } else if (e.key === "ArrowDown") {
                    e.preventDefault()
                    const next = historyCursor - 1
                    if (next < 0) {
                      setHistoryCursor(-1)
                      setTermInput("")
                    } else {
                      setHistoryCursor(next)
                      setTermInput(cmdHistory[next])
                    }
                  }
                }}
                placeholder="help | whoami | ls projects | leetcode"
                className="flex-1 bg-transparent text-text placeholder:text-muted/50 focus:outline-none"
              />
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
