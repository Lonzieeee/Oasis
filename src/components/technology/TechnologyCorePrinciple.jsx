import { LuBrain } from 'react-icons/lu'
import { useTypewriter } from '../../hooks/useTypewriter'
import { useInView } from '../../hooks/useInView'
import RisingCircleField from '../RisingCircleField'

const TITLE = 'Core Clinical Principle'

const BODY =
  'Technology in this system is designed to support, not replace, clinical decision-making. All AI-assisted insights and digital health tools are intended to enhance the ability of qualified healthcare professionals to deliver safe, accurate, and patient-centered mental health care. All assessments, recommendations, and care decisions remain under the supervision of trained clinicians.'

export default function TechnologyCorePrinciple() {
  const [sectionRef, inView] = useInView({ threshold: 0.2, rootMargin: '0px 0px -8% 0px' })

  const typedTitle = useTypewriter(TITLE, { enabled: inView, speed: 55, delay: 200 })
  const typedBody = useTypewriter(BODY, {
    enabled: inView && typedTitle.length === TITLE.length,
    speed: 18,
    delay: 400,
  })

  const titleComplete = typedTitle.length === TITLE.length
  const bodyComplete = typedBody.length === BODY.length

  return (
    <section
      id="core-principle"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden py-16 sm:py-20 md:py-24"
    >
      <RisingCircleField />

      <div className="safe-px relative z-10 mx-auto w-full max-w-3xl md:px-6 lg:px-10">
        <div
          className={[
            'reveal-up mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-brand/15 text-teal-brand ring-1 ring-teal-brand/25',
            inView ? 'in-view' : '',
          ].join(' ')}
        >
          <LuBrain className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </div>

        <h2 className="font-serif text-[clamp(1.75rem,3.5vw+0.5rem,2.75rem)] leading-tight font-medium text-white">
          <span aria-hidden="true">{typedTitle}</span>
          <span className="sr-only">{TITLE}</span>
          {!titleComplete && (
            <span className="typewriter-cursor ml-0.5 inline-block h-[0.9em] w-0.5 align-middle bg-teal-brand" />
          )}
        </h2>

        <p className="mt-6 min-h-[8.5rem] text-[15px] leading-relaxed text-neutral-200 sm:mt-8 sm:text-base md:text-[17px] md:leading-relaxed">
          <span aria-hidden="true">{typedBody}</span>
          <span className="sr-only">{BODY}</span>
          {titleComplete && !bodyComplete && (
            <span className="typewriter-cursor ml-0.5 inline-block h-[1em] w-0.5 align-middle bg-teal-brand" />
          )}
        </p>

        <div
          className={[
            'reveal-line mt-8 h-1 w-16 origin-left rounded-full bg-teal-brand',
            bodyComplete ? 'in-view' : '',
          ].join(' ')}
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
