import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  LuActivity,
  LuCalendarCheck,
  LuClipboardList,
  LuMapPin,
  LuMessageCircle,
  LuPhone,
  LuShieldCheck,
  LuStethoscope,
  LuTabletSmartphone,
  LuUserCheck,
  LuUsers,
  LuVideo,
} from 'react-icons/lu'
import { CARE_PATHWAY_IMAGES } from '../constants/assets'
import { useInView } from '../hooks/useInView'

const TAB_INTERVAL_MS = 8000

const PATHWAY_CONFIG = [
  {
    id: 'hospital',
    number: '01',
    image: CARE_PATHWAY_IMAGES.hospital,
    activeClass: 'bg-purple-brand border-purple-brand text-white',
    hoverClass: 'hover:bg-purple-brand/8 hover:border-purple-brand/40',
    featureIcons: [LuMessageCircle, LuClipboardList, LuStethoscope, LuCalendarCheck],
  },
  {
    id: 'community',
    number: '02',
    image: CARE_PATHWAY_IMAGES.community,
    activeClass: 'bg-teal-brand border-teal-brand text-white',
    hoverClass: 'hover:bg-teal-brand/10 hover:border-teal-brand/50',
    featureIcons: [LuUsers, LuMapPin, LuUserCheck, LuShieldCheck],
  },
  {
    id: 'digital',
    number: '03',
    image: CARE_PATHWAY_IMAGES.digital,
    activeClass: 'bg-purple-dark border-purple-dark text-white',
    hoverClass: 'hover:bg-purple-dark/8 hover:border-purple-dark/40',
    featureIcons: [LuVideo, LuPhone, LuTabletSmartphone, LuActivity],
  },
]

export default function CareDelivery() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState('hospital')
  const [sectionRef, inView] = useInView({ threshold: 0.1, rootMargin: '0px 0px -8% 0px' })
  const intervalRef = useRef(null)

  const pathways = useMemo(
    () =>
      PATHWAY_CONFIG.map((pathway) => ({
        ...pathway,
        tabTitle: t(`careDelivery.pathways.${pathway.id}.tabTitle`),
        tagline: t(`careDelivery.pathways.${pathway.id}.tagline`),
        title: t(`careDelivery.pathways.${pathway.id}.title`),
        imageAlt: t(`careDelivery.pathways.${pathway.id}.imageAlt`),
        description: t(`careDelivery.pathways.${pathway.id}.description`),
        features: t(`careDelivery.pathways.${pathway.id}.features`, {
          returnObjects: true,
        }).map((label, index) => ({
          label,
          icon: pathway.featureIcons[index],
        })),
      })),
    [t],
  )

  const activePathway = pathways.find((pathway) => pathway.id === activeTab) ?? pathways[0]

  const advanceTab = useCallback(() => {
    setActiveTab((current) => {
      const index = pathways.findIndex((pathway) => pathway.id === current)
      return pathways[(index + 1) % pathways.length].id
    })
  }, [pathways])

  const selectTab = (id) => {
    setActiveTab(id)
    if (!intervalRef.current) return

    clearInterval(intervalRef.current)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!prefersReducedMotion && inView) {
      intervalRef.current = setInterval(advanceTab, TAB_INTERVAL_MS)
    }
  }

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!inView || prefersReducedMotion) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
      return
    }

    intervalRef.current = setInterval(advanceTab, TAB_INTERVAL_MS)

    return () => {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [inView, advanceTab])

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="overflow-hidden bg-neutral-50 py-14 sm:py-16 md:py-20 lg:py-24 xl:py-28"
    >
      <div className="safe-px mx-auto max-w-7xl md:px-6 lg:px-10">
        <header
          className={['reveal-up mx-auto max-w-3xl text-center', inView ? 'in-view' : ''].join(' ')}
        >
          <h2 className="font-serif text-[clamp(1.5rem,3.5vw+0.5rem,2.75rem)] leading-tight font-medium text-purple-brand">
            {t('careDelivery.title')}
          </h2>
          <p
            className={[
              'reveal-up mt-4 text-[14px] leading-relaxed text-neutral-600 sm:mt-5 sm:text-[15px] md:text-base',
              inView ? 'in-view' : '',
            ].join(' ')}
            style={{ transitionDelay: '120ms' }}
          >
            {t('careDelivery.subtitle')}
          </p>
        </header>

        <div
          className={['reveal-up mt-10 sm:mt-12 lg:mt-14', inView ? 'in-view' : ''].join(' ')}
          style={{ transitionDelay: '200ms' }}
        >
          <div
            className="grid grid-cols-1 border border-neutral-200/80 sm:grid-cols-3"
            role="tablist"
            aria-label={t('careDelivery.tablistLabel')}
          >
            {pathways.map((pathway) => {
              const isActive = activeTab === pathway.id

              return (
                <button
                  key={pathway.id}
                  type="button"
                  role="tab"
                  id={`tab-${pathway.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${pathway.id}`}
                  onClick={() => selectTab(pathway.id)}
                  className={[
                    'border-b border-neutral-800/15 bg-white px-6 py-8 text-left transition-all duration-500 last:border-b-0 sm:border-r sm:border-b-0 sm:px-8 sm:py-10 sm:last:border-r-0 md:py-12',
                    isActive ? pathway.activeClass : ['text-neutral-800', pathway.hoverClass].join(' '),
                  ].join(' ')}
                >
                  <p
                    className={[
                      'mb-2 text-sm font-medium tracking-widest',
                      isActive ? 'text-white/75' : 'text-neutral-400',
                    ].join(' ')}
                  >
                    {pathway.number}.
                  </p>
                  <p
                    className={[
                      'font-serif text-[clamp(1.35rem,2.5vw,2rem)] leading-tight font-semibold',
                      isActive ? 'text-white' : 'text-purple-brand',
                    ].join(' ')}
                  >
                    {pathway.tabTitle}
                  </p>
                </button>
              )
            })}
          </div>

          <div
            key={activePathway.id}
            id={`panel-${activePathway.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activePathway.id}`}
            className="panel-fade-in mt-8 sm:mt-10 lg:mt-12"
          >
            <div className="grid gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">
              <div className="relative min-h-[260px] overflow-hidden rounded-2xl sm:min-h-[320px] md:min-h-[420px]">
                <img
                  src={activePathway.image}
                  alt={activePathway.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-linear-to-t from-purple-brand/70 via-purple-brand/20 to-transparent"
                  aria-hidden="true"
                />
                <p className="absolute bottom-6 left-6 max-w-[14ch] font-serif text-[clamp(1.5rem,3vw,2.5rem)] leading-tight font-semibold text-white sm:bottom-8 sm:left-8 md:bottom-10 md:left-10">
                  {activePathway.tagline}
                </p>
              </div>

              <div className="flex flex-col justify-center py-2 sm:py-4 md:py-6 lg:py-8">
                <h3 className="font-serif text-xl leading-snug font-semibold text-purple-brand sm:text-2xl lg:text-[1.75rem]">
                  {activePathway.title}
                </h3>

                <p className="mt-4 text-[14px] leading-relaxed text-neutral-600 sm:mt-5 sm:text-[15px] md:text-base">
                  {activePathway.description}
                </p>

                <ul className="mt-8 space-y-4 sm:mt-10">
                  {activePathway.features.map((feature) => {
                    const FeatureIcon = feature.icon

                    return (
                      <li
                        key={feature.label}
                        className="flex items-center gap-4 text-sm text-neutral-700 md:text-[15px]"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-brand/10 text-teal-brand">
                          <FeatureIcon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        {feature.label}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
