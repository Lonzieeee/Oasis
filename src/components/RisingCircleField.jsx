import { useMemo } from 'react'

function getParticleCount() {
  if (typeof window === 'undefined') return 70
  if (window.innerWidth < 640) return 40
  if (window.innerWidth < 1024) return 60
  return 90
}

function createParticles(count) {
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    size: 4 + Math.random() * 8,
    startX: Math.random() * 100,
    endX: Math.random() * 100,
    startY: 100 + Math.random() * 15,
    endY: -(10 + Math.random() * 30),
    duration: 7000 + Math.random() * 5000,
    delay: Math.random() * 11000,
    pulseDelay: Math.random() * 4000,
    variant: index % 2,
  }))
}

export default function RisingCircleField() {
  const particles = useMemo(() => createParticles(getParticleCount()), [])

  return (
    <div className="rise-field pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="rise-circle-container"
          style={{
            width: particle.size,
            height: particle.size,
            '--start-x': `${particle.startX}vw`,
            '--end-x': `${particle.endX}vw`,
            '--start-y': `${particle.startY}vh`,
            '--end-y': `${particle.endY}vh`,
            animationDuration: `${particle.duration}ms`,
            animationDelay: `${particle.delay}ms`,
          }}
        >
          <div
            className={particle.variant === 0 ? 'rise-circle rise-circle-teal' : 'rise-circle rise-circle-purple'}
            style={{ animationDelay: `${particle.pulseDelay}ms` }}
          />
        </div>
      ))}
    </div>
  )
}
