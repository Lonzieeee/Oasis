import { useMemo } from 'react'

const BUBBLE_COLORS = [
  'rgba(255, 255, 255, 0.55)',
  'rgba(10, 185, 178, 0.35)',
  'rgba(88, 44, 131, 0.28)',
  'rgba(255, 255, 255, 0.4)',
]

function getBubbleCount() {
  if (typeof window === 'undefined') return 100
  if (window.innerWidth < 640) return 55
  if (window.innerWidth < 1024) return 100
  return 160
}

function createBubbles(count) {
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    left: Math.random() * 100,
    speed: 5000 + Math.random() * 10000,
    delay: Math.random() * 12000,
    size: 0.45 + Math.random() * 0.85,
    color: BUBBLE_COLORS[index % BUBBLE_COLORS.length],
  }))
}

export default function BottomParticles() {
  const bubbles = useMemo(() => createBubbles(getBubbleCount()), [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="brand-particle-bg absolute inset-0" />
      <div className="bottom-particles absolute inset-0">
        {bubbles.map((bubble) => (
          <span
            key={bubble.id}
            className="brand-bubble"
            style={{
              left: `${bubble.left}%`,
              width: `${bubble.size}rem`,
              height: `${bubble.size}rem`,
              backgroundColor: bubble.color,
              animationDuration: `${bubble.speed}ms`,
              animationDelay: `${bubble.delay}ms`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
