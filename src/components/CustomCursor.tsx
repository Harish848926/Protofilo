import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const sync = () => {
      const active = finePointer.matches && !reducedMotion.matches
      setEnabled(active)
      document.body.classList.toggle('has-custom-cursor', active)
    }

    sync()
    finePointer.addEventListener('change', sync)
    reducedMotion.addEventListener('change', sync)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      finePointer.removeEventListener('change', sync)
      reducedMotion.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0
    let interactive = false

    const handleMove = (e: PointerEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY

      const target = e.target as HTMLElement | null
      interactive = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, select')
      )

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${interactive ? 0.6 : 1})`
        dotRef.current.style.opacity = '1'
      }
    }

    const handleLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0'
      if (ringRef.current) ringRef.current.style.opacity = '0'
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16

      if (ringRef.current) {
        const scale = interactive ? 1.55 : 1
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`
        ringRef.current.style.opacity = mouseX < 0 ? '0' : '1'
        ringRef.current.style.borderColor = interactive
          ? 'rgba(34, 211, 238, 0.75)'
          : 'rgba(96, 165, 250, 0.45)'
      }

      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-8 w-8 rounded-full border border-blue-400/50 opacity-0 transition-[border-color] duration-200"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-cyan-400 opacity-0"
        style={{ willChange: 'transform' }}
      />
    </div>
  )
}

