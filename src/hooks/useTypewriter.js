import { useEffect, useState } from 'react'

export function useTypewriter(text, { speed = 32, enabled = false, delay = 0 } = {}) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    if (!enabled) {
      setDisplayed('')
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setDisplayed(text)
      return
    }

    let index = 0
    let intervalId = null
    const startId = setTimeout(() => {
      intervalId = setInterval(() => {
        index += 1
        setDisplayed(text.slice(0, index))
        if (index >= text.length) clearInterval(intervalId)
      }, speed)
    }, delay)

    return () => {
      clearTimeout(startId)
      if (intervalId) clearInterval(intervalId)
    }
  }, [text, speed, enabled, delay])

  return displayed
}
