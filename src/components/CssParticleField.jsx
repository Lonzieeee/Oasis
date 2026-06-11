import { useMemo } from 'react'

const SPACING = 2560
const PARTICLE_COLORS = ['#582C83', '#0AB9B2', '#582C83', '#0AB9B2', '#3D1F5C']

function particles(max, spacing = SPACING) {
  const shadows = []
  for (let i = 0; i < max; i += 1) {
    const x = Math.floor(Math.random() * spacing)
    const y = Math.floor(Math.random() * spacing)
    const color = PARTICLE_COLORS[i % PARTICLE_COLORS.length]
    shadows.push(`${x}px ${y}px 0 0 ${color}`)
  }
  return shadows.join(', ')
}

const LAYERS = [
  { className: 'particle-layer-1', count: 320, size: 2, duration: 60 },
  { className: 'particle-layer-2', count: 260, size: 2, duration: 120 },
  { className: 'particle-layer-3', count: 280, size: 3, duration: 180 },
  { className: 'particle-layer-4', count: 300, size: 1, duration: 200 },
]

export default function CssParticleField() {
  const layers = useMemo(
    () =>
      LAYERS.map((layer) => ({
        ...layer,
        shadow: particles(layer.count),
        afterShadow: particles(Math.floor(layer.count * 0.75)),
      })),
    [],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="particle-page-bg absolute inset-0" />
      <div className="particle-animation-wrapper absolute inset-0">
        {layers.map((layer) => (
          <div
            key={layer.className}
            className={`particle ${layer.className}`}
            style={{
              width: layer.size,
              height: layer.size,
              boxShadow: layer.shadow,
              animationDuration: `${layer.duration}s`,
              '--particle-spacing': `${SPACING}px`,
            }}
          >
            <span
              style={{
                width: layer.size,
                height: layer.size,
                boxShadow: layer.afterShadow,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
