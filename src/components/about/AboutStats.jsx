import { useTranslation } from 'react-i18next'
import { ABOUT_STATS_IMAGE } from '../../constants/assets'
import { useCountUp } from '../../hooks/useCountUp'
import { useInView } from '../../hooks/useInView'

const STATS = [
  { value: 200, suffix: 'k+', labelKey: 'people' },
  { value: 5, suffix: '+', labelKey: 'facilities' },
  { value: 3, suffix: '', labelKey: 'pathways' },
]

function StatItem({ value, suffix, label, delay, inView }) {
  const count = useCountUp(value, { enabled: inView, duration: 2400 })

  return (
    <div
      className={['reveal-up text-center', inView ? 'in-view' : ''].join(' ')}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      <p className="font-serif text-[clamp(2.5rem,6vw+0.5rem,4rem)] leading-none font-medium tracking-tight text-white">
        {count}
        {suffix}
      </p>
      <p className="mt-3 text-[13px] font-medium tracking-[0.12em] text-teal-brand uppercase sm:text-sm">
        {label}
      </p>
    </div>
  )
}

export default function AboutStats() {
  const { t } = useTranslation()
  const [sectionRef, inView] = useInView({ threshold: 0.2, rootMargin: '0px 0px -6% 0px' })

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="relative flex min-h-[min(85dvh,40rem)] items-center overflow-hidden py-16 sm:min-h-[min(88dvh,44rem)] sm:py-20 lg:py-24"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={ABOUT_STATS_IMAGE}
          alt=""
          className="h-full w-full object-cover object-center"
          loading="lazy"
        />
      </div>

      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-linear-to-r from-black/70 via-black/45 to-black/30"
        aria-hidden="true"
      />

      <div className="safe-px relative z-10 mx-auto w-full max-w-7xl md:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8 lg:gap-12">
          {STATS.map((stat, index) => (
            <StatItem
              key={stat.labelKey}
              value={stat.value}
              suffix={stat.suffix}
              label={t(`about.stats.${stat.labelKey}`)}
              delay={120 + index * 140}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
