import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { LuEye, LuHeartHandshake, LuListChecks } from 'react-icons/lu'
import { ABOUT_OVERVIEW_IMAGE } from '../../constants/assets'
import { useInView } from '../../hooks/useInView'
import BottomParticles from '../BottomParticles'

const PILLAR_CONFIG = [
  {
    key: 'mission',
    icon: LuHeartHandshake,
    accent: 'text-teal-brand',
  },
  {
    key: 'vision',
    icon: LuEye,
    accent: 'text-purple-brand',
  },
  {
    key: 'goals',
    icon: LuListChecks,
    accent: 'text-purple-dark',
  },
]

function MissionCircleImage({ className = '', imageClassName = '', alt, inView = false }) {
  return (
    <div
      className={[
        'mission-circle-image overflow-hidden rounded-full border-[10px] border-teal-brand bg-teal-brand transition-[opacity,transform] duration-[1.6s] ease-[cubic-bezier(0.25,1,0.4,1)] lg:border-[14px] xl:border-[16px]',
        inView ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-0',
        className,
      ].join(' ')}
    >
      <img
        src={ABOUT_OVERVIEW_IMAGE}
        alt={alt}
        className={['h-full w-full object-cover', imageClassName].join(' ')}
        loading="lazy"
      />
    </div>
  )
}

export default function AboutMissionVision() {
  const { t } = useTranslation()
  const [sectionRef, inView] = useInView({ threshold: 0.1, rootMargin: '0px 0px -4% 0px' })

  const pillars = useMemo(
    () =>
      PILLAR_CONFIG.map((pillar) => ({
        ...pillar,
        title: t(`about.missionVision.pillars.${pillar.key}.title`),
        description: t(`about.missionVision.pillars.${pillar.key}.description`),
      })),
    [t],
  )

  return (
    <section
      id="mission-vision"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col overflow-hidden py-14 sm:py-16 md:py-20 lg:justify-center lg:py-0"
    >
      <BottomParticles />

      <div className="safe-px relative z-10 mx-auto w-full max-w-7xl md:px-6 lg:px-10">
        <div className="lg:max-w-[46%] xl:max-w-[42%]">
          <h2
            className={[
              'reveal-pillar-text font-serif text-[clamp(1.5rem,3.5vw+0.5rem,2.75rem)] leading-tight font-medium text-purple-brand',
              inView ? 'in-view' : '',
            ].join(' ')}
            style={{ '--reveal-delay': '100ms' }}
          >
            {t('about.missionVision.title')}
          </h2>

          <ul className="mt-8 space-y-8 sm:mt-10 sm:space-y-9 md:space-y-10">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon
              const baseDelay = 180 + index * 160

              return (
                <li key={pillar.key} className="flex items-start gap-4 sm:gap-5">
                  <div
                    className={[
                      'reveal-pillar-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-neutral-200/80 sm:h-12 sm:w-12',
                      pillar.accent,
                      inView ? 'in-view' : '',
                    ].join(' ')}
                    style={{ '--reveal-delay': `${baseDelay}ms` }}
                  >
                    <Icon className="h-5 w-5 sm:h-[1.35rem] sm:w-[1.35rem]" strokeWidth={1.75} aria-hidden="true" />
                  </div>

                  <div className="min-w-0 pt-0.5">
                    <h3
                      className={[
                        'reveal-pillar-text font-serif text-xl font-medium text-purple-brand sm:text-[1.35rem]',
                        inView ? 'in-view' : '',
                      ].join(' ')}
                      style={{ '--reveal-delay': `${baseDelay + 90}ms` }}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className={[
                        'reveal-pillar-text mt-2 text-[14px] leading-relaxed text-neutral-600 sm:text-[15px] md:text-base',
                        inView ? 'in-view' : '',
                      ].join(' ')}
                      style={{ '--reveal-delay': `${baseDelay + 170}ms` }}
                    >
                      {pillar.description}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      {/* Desktop only: full-height semicircle */}
      <div className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block" aria-hidden="true">
        <MissionCircleImage
          className="absolute top-1/2 right-0 h-full aspect-square -translate-y-1/2 translate-x-[58%] xl:translate-x-[55%]"
          imageClassName="object-center"
          alt=""
          inView={inView}
        />
      </div>
    </section>
  )
}
