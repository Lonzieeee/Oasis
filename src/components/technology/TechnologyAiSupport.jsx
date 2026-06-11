import {
  LuActivity,
  LuClipboardList,
  LuLayoutDashboard,
  LuTriangleAlert,
} from 'react-icons/lu'
import { useInView } from '../../hooks/useInView'
import ParticleCanvas from '../ParticleCanvas'

const FEATURES = [
  {
    icon: LuClipboardList,
    title: 'Early Mental Health Screening Support',
    description:
      'AI assists in structured mental health screening by supporting standardized questionnaires and identifying early signs of concern.',
    iconBg: 'bg-purple-brand/10',
    iconColor: 'text-purple-brand',
    hoverIcon: 'group-hover:bg-purple-brand group-hover:text-white',
    border: 'border-purple-brand/20 hover:border-purple-brand/45',
    shadow: 'shadow-purple-brand/5 hover:shadow-purple-brand/12',
  },
  {
    icon: LuActivity,
    title: 'Behavioral Pattern Detection',
    description:
      'The system identifies changes in mood, behavior, sleep, and emotional patterns over time to help clinicians understand patient trends.',
    iconBg: 'bg-teal-brand/10',
    iconColor: 'text-teal-brand',
    hoverIcon: 'group-hover:bg-teal-brand group-hover:text-white',
    border: 'border-teal-brand/30 hover:border-teal-brand',
    shadow: 'shadow-teal-brand/5 hover:shadow-teal-brand/12',
  },
  {
    icon: LuTriangleAlert,
    title: 'Risk Flagging for Clinicians',
    description:
      'The system highlights potential risk indicators to help clinicians prioritize follow-ups and interventions where needed.',
    iconBg: 'bg-purple-brand/10',
    iconColor: 'text-purple-dark',
    hoverIcon: 'group-hover:bg-purple-dark group-hover:text-white',
    border: 'border-purple-brand/20 hover:border-purple-dark/40',
    shadow: 'shadow-purple-brand/5 hover:shadow-purple-brand/12',
  },
  {
    icon: LuLayoutDashboard,
    title: 'Guided Clinical Insights',
    description:
      'AI-generated summaries help clinicians quickly understand patient progress, screening results, and behavioral trends.',
    iconBg: 'bg-teal-brand/10',
    iconColor: 'text-teal-brand',
    hoverIcon: 'group-hover:bg-teal-brand group-hover:text-white',
    border: 'border-teal-brand/30 hover:border-teal-brand',
    shadow: 'shadow-teal-brand/5 hover:shadow-teal-brand/12',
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

export default function TechnologyAiSupport() {
  const [sectionRef, headerInView] = useInView({ threshold: 0.12, rootMargin: '0px 0px -5% 0px' })
  const [cardsRef, cardsInView] = useInView({ threshold: 0.08, rootMargin: '0px 0px -6% 0px' })

  return (
    <section
      id="ai-support"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-16 sm:py-20 md:py-24 lg:py-28"
    >
      <ParticleCanvas />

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
            AI-Assisted Clinical Support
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
              AI tools are used to support clinicians by identifying patterns, improving screening
              accuracy, and enhancing decision-making in mental health care.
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
          className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:gap-6"
        >
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon

            return (
              <article
                key={feature.title}
                className={[
                  'innovation-card group reveal-card flex h-full flex-col rounded-2xl border bg-white/90 p-6 shadow-sm backdrop-blur-sm transition-[border-color,box-shadow,background-color] duration-300 hover:bg-white sm:p-7',
                  feature.border,
                  feature.shadow,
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
      </div>
    </section>
  )
}
