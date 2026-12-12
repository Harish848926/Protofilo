import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { AboutSection } from './components/AboutSection'
import { CertificationsSection } from './components/CertificationsSection'
import { ContactSection } from './components/ContactSection'
import { CustomCursor } from './components/CustomCursor'
import { HeroSection } from './components/HeroSection'
import { Navbar, type ThemeMode } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { TechStackSection } from './components/TechStackSection'
import { TimelineSection } from './components/TimelineSection'

gsap.registerPlugin(ScrollTrigger)

function getInitialTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem('color-scheme')
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // Ignore storage read errors
  }
  return 'dark'
}

function applyThemeMeta(mode: ThemeMode) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
  if (meta) meta.content = mode
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)
  const [modalOpen, setModalOpen] = useState(false)
  const lenisRef = useRef<Lenis | null>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    applyThemeMeta(theme)
  }, [theme])

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme' && (e.newValue === 'light' || e.newValue === 'dark')) {
        setTheme(e.newValue)
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem('color-scheme', next)
      } catch {
        // Ignore storage write errors
      }
      applyThemeMeta(next)
      return next
    })
  }, [])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let lenis: Lenis | null = null
    let rafCallback: ((time: number) => void) | null = null

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 1.08,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })
      lenisRef.current = lenis
      lenis.on('scroll', ScrollTrigger.update)

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000)
      }
      gsap.ticker.add(rafCallback)
      gsap.ticker.lagSmoothing(0)
    }

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        })
      }
    })

    return () => {
      ctx.revert()
      if (rafCallback) gsap.ticker.remove(rafCallback)
      lenis?.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!lenisRef.current) return
    if (modalOpen) {
      lenisRef.current.stop()
    } else {
      lenisRef.current.start()
    }
  }, [modalOpen])

  const scrollToSection = useCallback((href: string) => {
    const target = document.querySelector(href)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -20 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Scroll Progress Indicator */}
        <div
          className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent"
          aria-hidden="true"
        >
          <div
            ref={progressBarRef}
            className="h-full origin-left scale-x-0 bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
          />
        </div>

        <CustomCursor />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={scrollToSection}
        />

        <main id="main-content">
          <HeroSection onViewWork={() => scrollToSection('#projects')} />
          <AboutSection />
          <TechStackSection />
          <ProjectsSection onModalStateChange={setModalOpen} />
          <TimelineSection />
          <CertificationsSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  )
}

export default App
