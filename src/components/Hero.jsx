import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { HERO_IMAGES } from '../constants/assets'

const FADE_MS = 2000
const SLIDE_MS = 10000

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    HERO_IMAGES.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [])

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % HERO_IMAGES.length)
    }, SLIDE_MS)

    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100dvh-3.5rem)] items-center justify-start overflow-hidden sm:min-h-[calc(100dvh-4rem)] xl:min-h-[calc(100dvh-4.75rem)]"
    >
      <div className="absolute inset-0" aria-hidden="true">
        {HERO_IMAGES.map((src, index) => (
          <img
            key={src}
            src={src}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center"
            style={{
              opacity: index === activeIndex ? 1 : 0,
              transition: `opacity ${FADE_MS}ms ease-in-out`,
            }}
            fetchPriority={index === 0 ? 'high' : 'low'}
            decoding="async"
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-linear-to-r from-black/65 via-black/40 to-black/20 md:from-black/60 md:via-black/35 md:to-black/15"
        aria-hidden="true"
      />

      <div className="safe-px safe-pb relative z-10 mx-auto w-full max-w-7xl py-14 sm:py-16 md:px-6 md:py-20 lg:px-10 lg:py-28 xl:py-32">
        <div className="max-w-full text-left md:max-w-2xl lg:max-w-3xl">
          <h1 className="font-serif text-[clamp(1.5rem,5vw+0.25rem,3.75rem)] leading-[1.2] font-medium tracking-tight text-white sm:leading-[1.15]">
            You Are Not Alone in Your Mental Health Journey
          </h1>

          <p className="mt-4 text-[14px] leading-relaxed font-light tracking-wide text-white/90 sm:mt-5 sm:text-[15px] md:mt-6 md:text-base lg:text-[17px]">
            Oasis Hospital helps you track your wellbeing, understand your emotions, and connect
            to the right support when you need it.
          </p>

          <div className="mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center md:mt-10 md:gap-4">
            <a
            href="#appointment"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-teal-brand px-8 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-all duration-200 hover:bg-teal-dark hover:shadow-lg hover:shadow-teal-brand/25 sm:w-auto sm:min-w-[11rem] md:px-10 md:py-4"
            >
              Get Started
            </a>
            <Link
              to="/about"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-white/70 bg-white/5 px-8 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-sm transition-all duration-200 hover:border-white hover:bg-white/15 sm:w-auto sm:min-w-[11rem] md:px-10 md:py-4"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
