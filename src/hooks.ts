import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} · Disha Gupta` : 'Disha Gupta — Senior Software Engineer · Agentic AI & UI Architecture'
  }, [title])
}

/** Reveals items one by one; shows everything at once under reduced motion. */
export function useReveal(ms = 800) {
  const [shown, setShown] = useState(0)
  const timer = useRef<number>()
  const stop = () => window.clearInterval(timer.current)
  useEffect(() => stop, [])
  const run = (total: number) => {
    stop()
    if (prefersReducedMotion()) {
      setShown(total)
      return
    }
    setShown(0)
    let i = 0
    timer.current = window.setInterval(() => {
      i += 1
      setShown(i)
      if (i >= total) stop()
    }, ms)
  }
  const reset = () => {
    stop()
    setShown(0)
  }
  return { shown, run, reset }
}
