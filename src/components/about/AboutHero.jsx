import { ABOUT_HERO_IMAGE } from '../../constants/assets'
import { useMountReveal } from '../../hooks/useMountReveal'

export default function AboutHero() {
  const ready = useMountReveal()

  const scrollToOverview = (event) => {
    event.preventDefault()
    document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="about-hero"
      className="relative flex min-h-[calc(100dvh-3.5rem)] items-center justify-start overflow-hidden sm:min-h-[calc(100dvh-4rem)] xl:min-h-[calc(100dvh-4.75rem)]"
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={ABOUT_HERO_IMAGE}
          alt=""
          className="hero-ken-burns h-full w-full object-cover object-center"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div
        className={[
          'absolute inset-0 bg-black/35 transition-opacity duration-1000 ease-out',
          ready ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
        aria-hidden="true"
      />
      <div
        className={[
          'absolute inset-0 bg-linear-to-r from-black/50 via-black/20 to-transparent transition-opacity duration-1000 ease-out',
          ready ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
        style={{ transitionDelay: '80ms' }}
        aria-hidden="true"
      />

      <div className="safe-px safe-pb relative z-10 mx-auto w-full max-w-7xl py-14 sm:py-16 md:px-6 md:py-20 lg:px-10 lg:py-28 xl:py-32">
        <div className="max-w-full text-left md:max-w-2xl lg:max-w-3xl">
          <p
            className={[
              'reveal-up text-[11px] font-semibold tracking-[0.22em] text-teal-brand uppercase sm:text-xs',
              ready ? 'in-view' : '',
            ].join(' ')}
            style={{ transitionDelay: '120ms' }}
          >
            About Oasis Hospital
          </p>

          <h1
            className={[
              'reveal-up mt-3 font-serif text-[clamp(1.625rem,5vw+0.25rem,3.75rem)] leading-[1.2] font-medium tracking-tight text-white sm:mt-4 sm:leading-[1.15]',
              ready ? 'in-view' : '',
            ].join(' ')}
            style={{ transitionDelay: '220ms' }}
          >
            Our Commitment to Mental Health Care
          </h1>

          <p
            className={[
              'reveal-up mt-4 text-[14px] leading-relaxed font-light tracking-wide text-white/90 sm:mt-5 sm:text-[15px] md:mt-6 md:text-base lg:text-[17px]',
              ready ? 'in-view' : '',
            ].join(' ')}
            style={{ transitionDelay: '340ms' }}
          >
            We are a healthcare system dedicated to improving access to mental health services
            through early screening, community support, and clinician-guided care.
          </p>

          <div
            className={[
              'reveal-up mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center md:mt-10 md:gap-4',
              ready ? 'in-view' : '',
            ].join(' ')}
            style={{ transitionDelay: '460ms' }}
          >
            <a
              href="#overview"
              onClick={scrollToOverview}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-teal-brand px-8 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-all duration-200 hover:bg-teal-dark hover:shadow-lg hover:shadow-teal-brand/25 sm:w-auto sm:min-w-[11rem] md:px-10 md:py-4"
            >
              Learn More
            </a>
            <a
              href="/#appointment"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-white/70 bg-white/5 px-8 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-sm transition-all duration-200 hover:border-white hover:bg-white/15 sm:w-auto sm:min-w-[11rem] md:px-10 md:py-4"
            >
              Contact Hospital
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
