import { LuGlobe, LuTabletSmartphone, LuWifiLow } from 'react-icons/lu'
import { useInView } from '../../hooks/useInView'
import { useLoopTypewriter } from '../../hooks/useLoopTypewriter'

const BANNER_LINES = [
  'Accessible care for all communities',
  'Designed for mobile-first access, low connectivity environments, and multilingual populations.',
  'Because mental health care should not be limited by location or language.',
]

const BANNER_TYPEWRITER_OPTIONS = {
  typeSpeed: 62,
  deleteSpeed: 32,
  holdDuration: 5500,
  linePause: 600,
  lineCompletePause: [1400, 900, 900],
  startDelay: 500,
}

const FEATURES = [
  {
    icon: LuTabletSmartphone,
    title: 'Mobile-First Access',
    description:
      'The system is designed primarily for mobile devices to ensure accessibility in communities where smartphones are the main access point.',
    iconBg: 'bg-purple-brand/10',
    iconColor: 'text-purple-brand',
    hoverIcon: 'group-hover:bg-purple-brand group-hover:text-white',
    border: 'border-purple-brand/20 hover:border-purple-brand/45',
    shadow: 'shadow-purple-brand/5 hover:shadow-purple-brand/12',
  },
  {
    icon: LuWifiLow,
    title: 'Low Connectivity Support',
    description:
      'The platform is optimized for low-bandwidth environments to ensure usability in rural and resource-limited settings.',
    iconBg: 'bg-teal-brand/10',
    iconColor: 'text-teal-brand',
    hoverIcon: 'group-hover:bg-teal-brand group-hover:text-white',
    border: 'border-teal-brand/30 hover:border-teal-brand',
    shadow: 'shadow-teal-brand/5 hover:shadow-teal-brand/12',
  },
  {
    icon: LuGlobe,
    title: 'Multilingual Support',
    description:
      'Users can access services in multiple local languages to improve understanding, communication, and trust in care delivery.',
    iconBg: 'bg-purple-brand/10',
    iconColor: 'text-purple-dark',
    hoverIcon: 'group-hover:bg-purple-dark group-hover:text-white',
    border: 'border-purple-brand/20 hover:border-purple-dark/40',
    shadow: 'shadow-purple-brand/5 hover:shadow-purple-brand/12',
    highlight: true,
  },
]

function AccentIcon() {
  return (
    <svg
      className="absolute top-[0.4em] left-0 h-[0.35em] w-[0.35em] text-teal-brand sm:top-[0.35em] lg:top-5"
      viewBox="0 0 9 12"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8.99774 0.146548C9.01762 0.0422957 8.90256 -0.0363551 8.8088 0.0173858L0.251555 4.92037C0.0956501 5.00998 0 5.17304 0 5.34926V6.00003V6.65069C0 6.8269 0.0956501 6.99008 0.251555 7.07958L8.8088 11.9827C8.90256 12.0363 9.01762 11.9577 8.99774 11.8534V0.146548Z" />
    </svg>
  )
}

export default function TechnologyAccessible() {
  const [sectionRef, headerInView] = useInView({ threshold: 0.12, rootMargin: '0px 0px -5% 0px' })
  const [cardsRef, cardsInView] = useInView({ threshold: 0.08, rootMargin: '0px 0px -6% 0px' })
  const [bannerRef, bannerInView] = useInView({ threshold: 0.2, rootMargin: '0px 0px -8% 0px' })

  const { displayed: typedLines, activeIndex, isDeleting } = useLoopTypewriter(BANNER_LINES, {
    ...BANNER_TYPEWRITER_OPTIONS,
    enabled: bannerInView,
  })

  return (
    <section
      id="accessible-systems"
      ref={sectionRef}
      className="relative overflow-hidden bg-linear-to-b from-neutral-50 via-white to-neutral-50 py-16 sm:py-20 md:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(88,44,131,0.06),transparent)]"
        aria-hidden="true"
      />

      <div className="safe-px relative z-10 mx-auto max-w-7xl md:px-6 lg:px-10">
        <header className="max-w-3xl">
          <h2
            className={[
              'reveal-left relative pl-7 font-serif text-[clamp(1.5rem,3.5vw+0.5rem,2.75rem)] leading-tight font-medium tracking-tight text-purple-brand sm:pl-8 lg:pl-10',
              headerInView ? 'in-view' : '',
            ].join(' ')}
            style={{ '--reveal-delay': '60ms' }}
          >
            <AccentIcon />
            Accessible Digital Health Systems
          </h2>

          <div
            className={[
              'reveal-up relative mt-6 max-w-2xl pl-7 sm:mt-8 sm:pl-8 lg:pl-10',
              headerInView ? 'in-view' : '',
            ].join(' ')}
            style={{ transitionDelay: '180ms' }}
          >
            <div
              className={[
                'absolute top-0 left-0 h-full w-px origin-top bg-purple-brand/15 transition-transform duration-1000 ease-out',
                headerInView ? 'scale-y-100' : 'scale-y-0',
              ].join(' ')}
              aria-hidden="true"
            />
            <p className="text-[14px] leading-relaxed text-neutral-600 sm:text-[15px] md:text-base">
              We design healthcare technology that is simple, inclusive, and accessible across
              different communities, languages, and levels of digital access.
            </p>
          </div>

          <div
            className={[
              'reveal-line mt-6 h-1 w-16 origin-left rounded-full bg-teal-brand sm:mt-8 lg:ml-10',
              headerInView ? 'in-view' : '',
            ].join(' ')}
            style={{ '--reveal-delay': '280ms' }}
            aria-hidden="true"
          />
        </header>

        <div
          ref={cardsRef}
          className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-6"
        >
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon

            return (
              <article
                key={feature.title}
                className={[
                  'about-highlight-card group reveal-card flex h-full flex-col rounded-2xl border bg-white p-5 shadow-[0_6px_18px_rgba(0,0,0,0.05)] transition-[border-color,box-shadow,background-color] duration-300 hover:bg-white sm:p-6',
                  feature.border,
                  feature.shadow,
                  feature.highlight ? 'ring-2 ring-teal-brand/25' : '',
                  cardsInView ? 'in-view' : '',
                ].join(' ')}
                style={{ '--reveal-delay': `${index * 140}ms` }}
              >
                <div
                  className={[
                    'reveal-pillar-icon mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl shadow-sm ring-1 ring-neutral-200/80 transition-colors duration-300',
                    feature.iconBg,
                    feature.iconColor,
                    feature.hoverIcon,
                    cardsInView ? 'in-view' : '',
                  ].join(' ')}
                  style={{ '--reveal-delay': `${index * 140 + 80}ms` }}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>

                <h3
                  className={[
                    'reveal-pillar-text font-serif text-xl font-medium text-purple-brand sm:text-[1.35rem]',
                    cardsInView ? 'in-view' : '',
                  ].join(' ')}
                  style={{ '--reveal-delay': `${index * 140 + 160}ms` }}
                >
                  {feature.title}
                </h3>

                <p
                  className={[
                    'reveal-pillar-text mt-3 flex-1 text-[14px] leading-relaxed text-neutral-600 sm:text-[15px]',
                    cardsInView ? 'in-view' : '',
                  ].join(' ')}
                  style={{ '--reveal-delay': `${index * 140 + 240}ms` }}
                >
                  {feature.description}
                </p>

                <div
                  className={[
                    'reveal-line mt-5 h-px w-10 origin-left bg-teal-brand/50 transition-[width,background-color] duration-300 group-hover:w-14 group-hover:bg-teal-brand',
                    cardsInView ? 'in-view' : '',
                  ].join(' ')}
                  style={{ '--reveal-delay': `${index * 140 + 320}ms` }}
                />
              </article>
            )
          })}
        </div>

        <aside
          ref={bannerRef}
          className={[
            'reveal-up mt-12 text-center sm:mt-14 lg:mt-16',
            bannerInView ? 'in-view' : '',
          ].join(' ')}
          style={{ transitionDelay: '100ms' }}
        >
          <div className="mx-auto max-w-2xl">
            <div className="mx-auto mb-5 h-px w-16 bg-teal-brand/50 sm:mb-6" aria-hidden="true" />

            <h3 className="min-h-[2.6rem] font-serif text-[clamp(1.35rem,2.5vw+0.5rem,2rem)] font-medium leading-snug text-purple-brand sm:min-h-[2.75rem]">
              <span aria-hidden="true">{typedLines[0]}</span>
              <span className="sr-only">{BANNER_LINES[0]}</span>
              {activeIndex === 0 && !isDeleting && (
                <span className="typewriter-cursor ml-0.5 inline-block h-[0.85em] w-0.5 align-middle bg-teal-brand" />
              )}
            </h3>

            <p className="mt-4 min-h-[3.25em] text-[14px] leading-relaxed text-neutral-600 sm:min-h-[3em] sm:text-[15px] md:text-base">
              <span aria-hidden="true">{typedLines[1]}</span>
              <span className="sr-only">{BANNER_LINES[1]}</span>
              {activeIndex === 1 && (
                <span className="typewriter-cursor ml-0.5 inline-block h-[1em] w-0.5 align-middle bg-teal-brand" />
              )}
            </p>

            <p className="mt-3 min-h-[1.5em] font-serif text-lg font-medium text-teal-brand sm:text-xl">
              <span aria-hidden="true">{typedLines[2]}</span>
              <span className="sr-only">{BANNER_LINES[2]}</span>
              {activeIndex === 2 && (
                <span
                  className={[
                    'typewriter-cursor ml-0.5 inline-block h-[0.9em] w-0.5 align-middle bg-purple-brand',
                    isDeleting ? 'opacity-70' : '',
                  ].join(' ')}
                />
              )}
            </p>

            <div className="mx-auto mt-5 h-px w-16 bg-teal-brand/50 sm:mt-6" aria-hidden="true" />
          </div>
        </aside>
      </div>
    </section>
  )
}
