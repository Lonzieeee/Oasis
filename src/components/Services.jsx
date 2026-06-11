import {
  LuBot,
  LuChartLine,
  LuClipboardCheck,
  LuGlobe,
  LuHeartPulse,
  LuStethoscope,
} from 'react-icons/lu'
import { useInView } from '../hooks/useInView'
import ParticleCanvas from './ParticleCanvas'

const SERVICES = [
  {
    icon: LuClipboardCheck,
    title: 'Early Mental Health Screening',
    description:
      'Detect mental health risks early using standardized assessment tools like PHQ-9 and GAD-7 — helping identify concerns before they escalate and guiding you toward timely support.',
  },
  {
    icon: LuHeartPulse,
    title: 'Mood & Wellbeing Tracking',
    description:
      'Track daily mood, stress levels, and emotional wellbeing over time with simple check-ins that reveal patterns and help you understand your mental health journey.',
  },
  {
    icon: LuBot,
    title: 'AI-Assisted Support',
    description:
      'Receive guided emotional support and personalized insights based on your inputs — available anytime to help you reflect, cope, and stay on track between sessions.',
  },
  {
    icon: LuStethoscope,
    title: 'Clinician Dashboard',
    description:
      'Enable healthcare providers to monitor patient progress, risk levels, and screening results in one secure view — so care teams can respond proactively and collaboratively.',
  },
  {
    icon: LuChartLine,
    title: 'Progress & Analytics',
    description:
      'Visualize mental health trends and improvements over time with clear charts and summaries that turn your wellbeing data into meaningful, actionable insights.',
  },
  {
    icon: LuGlobe,
    title: 'Accessible Digital Care',
    description:
      'Mobile-friendly, simple, and designed for diverse communities and languages — bringing quality mental health support to everyone, wherever they are.',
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

export default function Services() {
  const [sectionRef, headerInView] = useInView({ threshold: 0.12, rootMargin: '0px 0px -5% 0px' })
  const [cardsRef, cardsInView] = useInView({ threshold: 0.05, rootMargin: '0px 0px -6% 0px' })

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-14 sm:py-16 md:py-20 lg:py-24 xl:py-28"
    >
      <ParticleCanvas />

      <div className="safe-px relative z-10 mx-auto w-full max-w-7xl md:px-6 lg:px-10">
        <header className="max-w-3xl md:max-w-2xl lg:ml-4 lg:max-w-4xl">
          <h2
            className={[
              'reveal-up relative pl-7 font-serif text-[clamp(1.5rem,3.5vw+0.5rem,2.75rem)] leading-tight font-medium tracking-tight text-purple-brand sm:pl-8 lg:pl-10',
              headerInView ? 'in-view' : '',
            ].join(' ')}
          >
            <AccentIcon />
            What We Offer
          </h2>

          <div
            className={[
              'reveal-up relative mt-6 max-w-2xl pl-7 sm:mt-8 sm:pl-8 lg:pl-10',
              headerInView ? 'in-view' : '',
            ].join(' ')}
            style={{ transitionDelay: '150ms' }}
          >
            <div
              className="absolute top-0 left-0 h-full w-px bg-purple-brand/15"
              aria-hidden="true"
            />
            <p className="text-[14px] leading-relaxed text-neutral-600 sm:text-[15px] md:text-base">
              A comprehensive digital mental health system designed for patients, clinicians,
              and healthcare providers.
            </p>
          </div>
        </header>

        <div
          ref={cardsRef}
          className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 md:gap-6 lg:mt-16 xl:grid-cols-3 xl:gap-6 2xl:gap-8"
        >
          {SERVICES.map((service, index) => {
            const Icon = service.icon

            return (
              <article
                key={service.title}
                className={[
                  'group reveal-card flex h-full flex-col rounded-xl border border-teal-brand/35 bg-white/85 p-5 shadow-sm shadow-purple-brand/5 backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-300 hover:border-teal-brand hover:bg-white/95 hover:shadow-md hover:shadow-teal-brand/10 sm:p-6 md:p-7',
                  cardsInView ? 'in-view' : '',
                ].join(' ')}
                style={{ '--reveal-delay': `${index * 110}ms` }}
              >
                <div className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-teal-brand/10 text-teal-brand transition-colors duration-300 group-hover:bg-teal-brand group-hover:text-white sm:mb-5">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mb-2 font-serif text-base leading-snug text-purple-brand sm:mb-3 sm:text-lg md:text-xl">
                  {service.title}
                </h3>

                <p className="flex-1 text-[13px] leading-relaxed text-neutral-600 sm:text-[14px] md:text-[15px]">
                  {service.description}
                </p>

                <div className="mt-4 h-px w-10 bg-teal-brand/60 transition-all duration-300 group-hover:w-14 group-hover:bg-teal-brand sm:mt-5" />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
