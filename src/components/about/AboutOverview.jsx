import { LuHeartHandshake, LuHospital, LuLayers } from 'react-icons/lu'
import { ABOUT_OVERVIEW_IMAGE } from '../../constants/assets'
import { useInView } from '../../hooks/useInView'
import CssParticleField from '../CssParticleField'

const OVERVIEW_PARAGRAPHS = [
  'We are part of a healthcare system focused on delivering accessible and integrated mental health services across hospital, community, and digital care settings.',
  'Our services are provided through qualified healthcare professionals, supported by structured clinical processes and evidence-based mental health practices.',
  'The system is designed to strengthen early detection, improve continuity of care, and ensure that individuals receive appropriate support across different levels of need.',
  'We combine traditional in-person healthcare services with digital tools to enhance accessibility, improve monitoring, and support better clinical decision-making.',
]

const CARDS = [
  {
    icon: LuHospital,
    title: 'Who We Are',
    description:
      'A healthcare system delivering integrated mental health services through trained professionals and structured clinical care.',
    accent: 'text-purple-brand',
    ring: 'ring-purple-brand/15',
  },
  {
    icon: LuHeartHandshake,
    title: 'Our Purpose',
    description:
      'To improve access to mental health services through early detection, continuous support, and community-based care.',
    accent: 'text-teal-brand',
    ring: 'ring-teal-brand/20',
  },
  {
    icon: LuLayers,
    title: 'Care Model',
    description:
      'A hybrid system combining hospital-based care, community outreach, and digital health tools.',
    accent: 'text-purple-dark',
    ring: 'ring-purple-brand/15',
  },
]

export default function AboutOverview() {
  const [sectionRef, sectionInView] = useInView({ threshold: 0.08, rootMargin: '0px 0px -4% 0px' })
  const [cardsRef, cardsInView] = useInView({ threshold: 0.05, rootMargin: '0px 0px -6% 0px' })

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col overflow-hidden"
    >
      <CssParticleField />

      <div className="safe-px relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center py-10 sm:py-12 md:px-6 md:py-14 lg:px-10 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-16">
          <div className="space-y-5 sm:space-y-6">
            <h2
              className={[
                'reveal-up font-serif text-[clamp(1.5rem,3.5vw+0.5rem,2.75rem)] leading-tight font-medium text-purple-brand',
                sectionInView ? 'in-view' : '',
              ].join(' ')}
            >
              Hospital &amp; Organization Overview
            </h2>

            <div className="space-y-4">
              {OVERVIEW_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className={[
                    'reveal-up text-[14px] leading-relaxed text-neutral-600 sm:text-[15px] md:text-base',
                    sectionInView ? 'in-view' : '',
                  ].join(' ')}
                  style={{ transitionDelay: `${120 + index * 80}ms` }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              className={[
                'reveal-up h-1 w-16 rounded-full bg-teal-brand',
                sectionInView ? 'in-view' : '',
              ].join(' ')}
              style={{ transitionDelay: '480ms' }}
              aria-hidden="true"
            />
          </div>

          <div
            className={[
              'reveal-right relative mx-auto aspect-4/3 w-full max-w-xl overflow-hidden rounded-2xl shadow-lg shadow-purple-brand/10 lg:mx-0 lg:max-w-none lg:aspect-square',
              sectionInView ? 'in-view' : '',
            ].join(' ')}
            style={{ transitionDelay: '160ms' }}
          >
            <img
              src={ABOUT_OVERVIEW_IMAGE}
              alt="Professional healthcare consultation space with medical equipment"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-0 bg-linear-to-t from-purple-brand/20 via-transparent to-teal-brand/10"
              aria-hidden="true"
            />
          </div>
        </div>

        <div
          ref={cardsRef}
          className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-3 lg:gap-6"
        >
          {CARDS.map((card, index) => {
            const Icon = card.icon

            return (
              <article
                key={card.title}
                className={[
                  'about-highlight-card group reveal-card rounded-2xl bg-white/80 p-5 shadow-md shadow-purple-brand/8 ring-1 backdrop-blur-md transition-[box-shadow,background-color] duration-300 hover:bg-white/95 hover:shadow-lg hover:shadow-teal-brand/12 sm:p-6',
                  card.ring,
                  cardsInView ? 'in-view' : '',
                ].join(' ')}
                style={{ '--reveal-delay': `${index * 120}ms` }}
              >
                <div
                  className={[
                    'mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-neutral-200/80',
                    card.accent,
                  ].join(' ')}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>

                <h3 className="font-serif text-xl font-medium text-purple-brand sm:text-[1.35rem]">
                  {card.title}
                </h3>

                <p className="mt-2.5 text-[14px] leading-relaxed text-neutral-600 sm:text-[15px]">
                  {card.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
