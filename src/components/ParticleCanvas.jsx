import { useEffect, useRef } from 'react'

const COLORS = ['#0AB9B2', '#582C83', '#582C83', '#3D1F5C', '#582C83', '#0AB9B2']
function getMaxParticles() {
  if (typeof window === 'undefined') return 70
  if (window.innerWidth < 640) return 30
  if (window.innerWidth < 1024) return 45
  return 70
}

function hexToRGBA(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function randomFromArray(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

class Particle {
  constructor(canvas) {
    this.canvas = canvas
    this.type = Math.random() > 0.55 ? 'bubble' : 'line'
    this.coords = {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
    }
    this.velocity = {
      x: (Math.random() < 0.5 ? -1 : 1) * (Math.random() * 0.7),
      y: (Math.random() < 0.5 ? -1 : 1) * (Math.random() * 0.7),
    }
    this.alpha = 0.1
    this.hex = randomFromArray(COLORS)
    this.color = hexToRGBA(this.hex, this.alpha)
    this.strokeWidth = Math.random() * (Math.random() > 0.5 ? 1.5 : 2.5)

    if (this.type === 'bubble') {
      this.diameter = this.getCircleDiameter()
    } else {
      this.length = randomFromArray([5, 7, 3, 10])
      this.rotateSpeed = randomFromArray([10, 30, 60, 120])
      this.rotateClockwise = Math.random() < 0.5
      this.rotation = 0
    }
  }

  getCircleDiameter() {
    let diameter = 0
    while (diameter < 4) {
      diameter = Math.random() * 7 * 2
    }
    return diameter
  }

  respawn() {
    this.coords = {
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
    }
    this.alpha = 0.1
    this.color = hexToRGBA(this.hex, this.alpha)
  }

  update() {
    if (this.alpha < 1) {
      this.alpha = Math.min(1, this.alpha + 0.01)
      this.color = hexToRGBA(this.hex, this.alpha)
    }

    this.coords.x += this.velocity.x
    this.coords.y += this.velocity.y

    if (this.type === 'line') {
      this.rotation += (this.rotateClockwise ? 1 : -1) * (this.rotateSpeed / 1000)
    }

    const margin = 24
    if (
      this.coords.x < -margin ||
      this.coords.x > this.canvas.width + margin ||
      this.coords.y < -margin ||
      this.coords.y > this.canvas.height + margin
    ) {
      this.respawn()
    }
  }

  draw(ctx) {
    ctx.save()

    if (this.type === 'bubble') {
      ctx.beginPath()
      ctx.arc(this.coords.x, this.coords.y, this.diameter / 2, 0, Math.PI * 2)
      ctx.fillStyle = this.color
      ctx.fill()
    } else {
      ctx.translate(this.coords.x, this.coords.y)
      ctx.rotate(this.rotation)
      ctx.beginPath()
      ctx.moveTo(-this.length / 2, 0)
      ctx.lineTo(this.length / 2, 0)
      ctx.strokeStyle = this.color
      ctx.lineWidth = this.strokeWidth
      ctx.stroke()
    }

    ctx.restore()
  }
}

export default function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = canvas.getContext('2d')
    let animationId = 0
    let particles = []

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      canvas.width = parent.offsetWidth
      canvas.height = parent.offsetHeight
    }

    const init = () => {
      resize()
      particles = Array.from({ length: getMaxParticles() }, () => new Particle(canvas))
    }

    const draw = () => {
      if (!ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((particle) => {
        particle.update()
        particle.draw(ctx)
      })
    }

    init()

    if (!prefersReducedMotion) {
      const loop = () => {
        draw()
        animationId = requestAnimationFrame(loop)
      }
      animationId = requestAnimationFrame(loop)
    } else {
      draw()
    }

    const handleResize = () => {
      init()
      if (prefersReducedMotion) draw()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
