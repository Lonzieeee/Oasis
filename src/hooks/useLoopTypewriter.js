import { useEffect, useRef, useState } from 'react'

export function useLoopTypewriter(lines, options = {}) {
  const [displayed, setDisplayed] = useState(() => lines.map(() => ''))
  const [activeIndex, setActiveIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  const optionsRef = useRef(options)
  optionsRef.current = options

  const linesKey = lines.join('\n')
  const enabled = options.enabled ?? false

  useEffect(() => {
    const currentLines = linesKey.split('\n')
    const {
      enabled = false,
      typeSpeed = 55,
      deleteSpeed = 28,
      holdDuration = 5000,
      linePause = 500,
      lineCompletePause = 1000,
      startDelay = 400,
    } = optionsRef.current

    if (!enabled) {
      setDisplayed(currentLines.map(() => ''))
      setActiveIndex(0)
      setIsDeleting(false)
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setDisplayed([...currentLines])
      setActiveIndex(-1)
      setIsDeleting(false)
      return
    }

    let cancelled = false
    let lineIndex = 0
    let charIndex = 0
    let phase = 'typing'
    let timeoutId = null

    const schedule = (fn, delay) => {
      timeoutId = setTimeout(fn, delay)
    }

    const getCompletePause = (index) => {
      if (Array.isArray(lineCompletePause)) {
        return lineCompletePause[index] ?? linePause
      }
      return lineCompletePause
    }

    const setLineDisplay = (index, count) => {
      setDisplayed((prev) => {
        const next = [...prev]
        next[index] = currentLines[index].slice(0, count)
        return next
      })
    }

    const tick = () => {
      if (cancelled) return

      const line = currentLines[lineIndex]

      if (phase === 'typing') {
        charIndex += 1
        setIsDeleting(false)
        setActiveIndex(lineIndex)
        setLineDisplay(lineIndex, charIndex)

        if (charIndex >= line.length) {
          setLineDisplay(lineIndex, line.length)

          if (lineIndex < currentLines.length - 1) {
            phase = 'lineComplete'
            schedule(tick, getCompletePause(lineIndex))
          } else {
            phase = 'hold'
            setActiveIndex(-1)
            schedule(tick, holdDuration)
          }
        } else {
          schedule(tick, typeSpeed)
        }
      } else if (phase === 'lineComplete') {
        lineIndex += 1
        charIndex = 0
        phase = 'typing'
        schedule(tick, linePause)
      } else if (phase === 'hold') {
        phase = 'deleting'
        charIndex = currentLines[lineIndex].length
        schedule(tick, linePause)
      } else if (phase === 'deleting') {
        setIsDeleting(true)
        setActiveIndex(lineIndex)

        if (charIndex > 0) {
          charIndex -= 1
          setLineDisplay(lineIndex, charIndex)
          schedule(tick, deleteSpeed)
        } else if (lineIndex > 0) {
          lineIndex -= 1
          charIndex = currentLines[lineIndex].length
          schedule(tick, linePause)
        } else {
          phase = 'typing'
          charIndex = 0
          setIsDeleting(false)
          schedule(tick, linePause)
        }
      }
    }

    schedule(tick, startDelay)

    return () => {
      cancelled = true
      clearTimeout(timeoutId)
    }
  }, [enabled, linesKey])

  return { displayed, activeIndex, isDeleting }
}
