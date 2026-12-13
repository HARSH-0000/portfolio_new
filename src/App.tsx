import { useEffect, useState } from "react"
import { About } from "./components/About"
import { BackgroundFX } from "./components/BackgroundFX"
import { CommandPalette } from "./components/CommandPalette"
import { Contact } from "./components/Contact"
import { Credentials } from "./components/Credentials"
import { Cursor3D } from "./components/Cursor3D"
import { Experience } from "./components/Experience"
import { Footer } from "./components/Footer"
import { Hero } from "./components/Hero"
import { IntroGate } from "./components/IntroGate"
import { Marquee } from "./components/Marquee"
import { Navbar } from "./components/Navbar"
import { Preloader } from "./components/Preloader"
import { Projects } from "./components/Projects"
import { Skills } from "./components/Skills"

function App() {
  const [stage, setStage] = useState<"intro" | "loading" | "main">("intro")
  const [gateMounted, setGateMounted] = useState(true)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [paletteMode, setPaletteMode] = useState<"palette" | "terminal">("palette")

  const handleEnter = () => {
    // mount the preloader instantly, underneath the fading gate
    setStage("loading")
    setTimeout(() => setGateMounted(false), 500)
  }

  const openPalette = (mode: "palette" | "terminal" = "palette") => {
    setPaletteMode(mode)
    setPaletteOpen(true)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setPaletteMode("palette")
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <>
      <Cursor3D />
      {stage === "loading" && <Preloader onDone={() => setStage("main")} />}
      {gateMounted && <IntroGate onEnter={handleEnter} />}
      <BackgroundFX />
      <Navbar onOpenPalette={openPalette} />
      {paletteOpen && (
        <CommandPalette
          mode={paletteMode}
          onModeChange={setPaletteMode}
          onClose={() => setPaletteOpen(false)}
        />
      )}
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Marquee />
        <Skills />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
