import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  LuBadgeCheck,
  LuCalendarDays,
  LuCircleCheck,
  LuClipboardPen,
  LuHeartHandshake,
  LuHeartPulse,
  LuLanguages,
  LuMessageSquareText,
  LuUser,
} from 'react-icons/lu'
import { useInView } from '../hooks/useInView'
import ParticleCanvas from './ParticleCanvas'

const STEP_KEYS = [
  { key: 'submit', icon: LuClipboardPen },
  { key: 'review', icon: LuHeartHandshake },
  { key: 'confirm', icon: LuBadgeCheck },
]

const SERVICE_TYPE_KEYS = ['screening', 'counselling', 'followUp', 'family', 'other']

const CARE_MODE_KEYS = ['inPerson', 'online', 'either']

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  serviceType: '',
  careMode: '',
  preferredDate: '',
  preferredTime: '',
  notes: '',
}

const inputBaseClass =
  'w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-neutral-800 outline-none transition-colors placeholder:text-neutral-400'

const labelClass = 'mb-1.5 block text-sm font-medium text-neutral-700'

function getInputClass(hasError) {
  return [
    inputBaseClass,
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-400/20'
      : 'border-neutral-200 focus:border-teal-brand focus:ring-2 focus:ring-teal-brand/15',
  ].join(' ')
}

function validateForm(values) {
  const errors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'fullNameRequired'
  }

  if (!values.phone.trim()) {
    errors.phone = 'phoneRequired'
  } else if (!/^[\d\s+()-]{7,}$/.test(values.phone.trim())) {
    errors.phone = 'phoneInvalid'
  }

  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'emailInvalid'
  }

  if (!values.serviceType) {
    errors.serviceType = 'serviceTypeRequired'
  }

  if (!values.careMode) {
    errors.careMode = 'careModeRequired'
  }

  if (!values.preferredDate) {
    errors.preferredDate = 'preferredDateRequired'
  }

  if (!values.preferredTime) {
    errors.preferredTime = 'preferredTimeRequired'
  }

  return errors
}

function RequiredMark() {
  return (
    <span className="ml-0.5 text-red-500" aria-hidden="true">
      *
    </span>
  )
}

function FieldError({ id, message }) {
  if (!message) return null

  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600" role="alert">
      <span aria-hidden="true">•</span>
      {message}
    </p>
  )
}

function SectionLegend({ icon: Icon, children }) {
  return (
    <legend className="mb-3 flex items-center gap-2.5">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-brand/10 text-teal-brand">
        <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
      </span>
      <span className="text-[11px] font-semibold tracking-[0.14em] text-purple-brand uppercase">
        {children}
      </span>
    </legend>
  )
}

function TimelineStep({ icon: StepIcon, index, stepLabel, title, description, isLast }) {
  return (
    <li className={['relative flex gap-4 sm:gap-5', isLast ? '' : 'pb-8'].join(' ')}>
      <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-teal-brand/30 bg-white text-teal-brand shadow-sm sm:h-11 sm:w-11">
        <StepIcon className="h-[18px] w-[18px] sm:h-5 sm:w-5" strokeWidth={2} aria-hidden="true" />
      </span>
      <div className="pt-1.5">
        <p className="text-[10px] font-semibold tracking-[0.14em] text-teal-brand uppercase">
          {stepLabel}
        </p>
        <h3 className="mt-0.5 font-serif text-lg leading-snug text-purple-brand sm:text-xl">
          {title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{description}</p>
      </div>
    </li>
  )
}

export default function Book() {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [showErrors, setShowErrors] = useState(false)
  const [sectionRef, inView] = useInView({ threshold: 0.1, rootMargin: '0px 0px -8% 0px' })

  const steps = useMemo(
    () =>
      STEP_KEYS.map((step) => ({
        ...step,
        title: t(`book.steps.${step.key}.title`),
        description: t(`book.steps.${step.key}.description`),
      })),
    [t],
  )

  const errorCount = Object.keys(errors).length

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }))

    if (!showErrors) return

    const nextValues = { ...form, [name]: value }
    const nextErrors = validateForm(nextValues)
    setErrors(nextErrors)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validateForm(form)
    setErrors(validationErrors)
    setShowErrors(true)

    if (Object.keys(validationErrors).length > 0) return

    setSubmitted(true)
  }

  return (
    <section
      id="appointment"
      ref={sectionRef}
      className="relative min-h-[90svh] overflow-hidden bg-linear-to-b from-white to-[#f7f9fc] py-14 sm:py-16 md:py-20 lg:py-24"
    >
      <ParticleCanvas />

      <div className="safe-px relative z-10 mx-auto max-w-7xl md:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <div
            className={[
              'reveal-left max-w-xl lg:max-w-none',
              inView ? 'in-view' : '',
            ].join(' ')}
          >
            <h2 className="font-serif text-[clamp(1.75rem,3vw+0.5rem,2.5rem)] leading-tight font-medium text-purple-brand">
              {t('book.title')}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-600 md:text-base">
              {t('book.subtitle')}
            </p>

            <ol className="relative mt-8 sm:mt-10">
              <div
                className="absolute top-5 bottom-5 left-[19px] w-px bg-teal-brand/25 sm:left-[21px]"
                aria-hidden="true"
              />

              {steps.map((step, index) => (
                <TimelineStep
                  key={step.key}
                  icon={step.icon}
                  index={index}
                  stepLabel={t('book.stepLabel', { step: index + 1 })}
                  title={step.title}
                  description={step.description}
                  isLast={index === steps.length - 1}
                />
              ))}
            </ol>

            <div className="mt-8 rounded-2xl border border-teal-brand/25 bg-teal-brand/12 p-5 shadow-sm backdrop-blur-md sm:mt-10 sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20">
                  <LuLanguages className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-lg leading-snug text-purple-brand sm:text-xl">
                    {t('book.languageCard.title')}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                    {t('book.languageCard.description')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className={[
              'reveal-right w-full',
              inView ? 'in-view' : '',
            ].join(' ')}
            style={{ transitionDelay: '150ms' }}
          >
            <div className="rounded-3xl border border-white/70 bg-white/75 p-6 shadow-[0_10px_40px_rgba(88,44,131,0.07)] backdrop-blur-md sm:p-8">
              {submitted ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center px-2 text-center sm:min-h-[480px]">
                  <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-teal-brand/10 text-teal-brand">
                    <LuCircleCheck className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <p className="font-serif text-2xl text-purple-brand">{t('book.success.title')}</p>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-600">
                    {t('book.success.message')}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {showErrors && errorCount > 0 && (
                    <div
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                      role="alert"
                      aria-live="polite"
                    >
                      <p className="font-medium">{t('book.formError')}</p>
                      <p className="mt-1 text-xs text-red-600/90">
                        {t('book.formErrorCount', { count: errorCount })}
                      </p>
                    </div>
                  )}

                  <fieldset className="space-y-3.5">
                    <SectionLegend icon={LuUser}>{t('book.sections.personalInformation')}</SectionLegend>

                    <label className="block">
                      <span className={labelClass}>
                        {t('book.fields.fullName')}
                        <RequiredMark />
                      </span>
                      <input
                        type="text"
                        name="fullName"
                        value={form.fullName}
                        onChange={(event) => updateField('fullName', event.target.value)}
                        autoComplete="name"
                        className={getInputClass(Boolean(errors.fullName))}
                        placeholder={t('book.placeholders.fullName')}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      />
                      <FieldError
                        id="error-fullName"
                        message={errors.fullName ? t(`book.errors.${errors.fullName}`) : ''}
                      />
                    </label>

                    <label className="block">
                      <span className={labelClass}>
                        {t('book.fields.phone')}
                        <RequiredMark />
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={(event) => updateField('phone', event.target.value)}
                        autoComplete="tel"
                        className={getInputClass(Boolean(errors.phone))}
                        placeholder={t('book.placeholders.phone')}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                      />
                      <FieldError
                        id="error-phone"
                        message={errors.phone ? t(`book.errors.${errors.phone}`) : ''}
                      />
                    </label>

                    <label className="block">
                      <span className={labelClass}>
                        {t('book.fields.email')}{' '}
                        <span className="font-normal text-neutral-400">{t('book.fields.emailOptional')}</span>
                      </span>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={(event) => updateField('email', event.target.value)}
                        autoComplete="email"
                        className={getInputClass(Boolean(errors.email))}
                        placeholder={t('book.placeholders.email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                      />
                      <FieldError
                        id="error-email"
                        message={errors.email ? t(`book.errors.${errors.email}`) : ''}
                      />
                    </label>
                  </fieldset>

                  <fieldset className="space-y-3.5">
                    <SectionLegend icon={LuHeartPulse}>{t('book.sections.serviceRequired')}</SectionLegend>

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <label className="block">
                        <span className={labelClass}>
                          {t('book.fields.service')}
                          <RequiredMark />
                        </span>
                        <select
                          name="serviceType"
                          value={form.serviceType}
                          onChange={(event) => updateField('serviceType', event.target.value)}
                          className={getInputClass(Boolean(errors.serviceType))}
                          aria-invalid={Boolean(errors.serviceType)}
                          aria-describedby={errors.serviceType ? 'error-serviceType' : undefined}
                        >
                          <option value="" disabled>
                            {t('book.placeholders.selectService')}
                          </option>
                          {SERVICE_TYPE_KEYS.map((key) => (
                            <option key={key} value={key}>
                              {t(`book.serviceTypes.${key}`)}
                            </option>
                          ))}
                        </select>
                        <FieldError
                          id="error-serviceType"
                          message={errors.serviceType ? t(`book.errors.${errors.serviceType}`) : ''}
                        />
                      </label>

                      <label className="block">
                        <span className={labelClass}>
                          {t('book.fields.appointmentMode')}
                          <RequiredMark />
                        </span>
                        <select
                          name="careMode"
                          value={form.careMode}
                          onChange={(event) => updateField('careMode', event.target.value)}
                          className={getInputClass(Boolean(errors.careMode))}
                          aria-invalid={Boolean(errors.careMode)}
                          aria-describedby={errors.careMode ? 'error-careMode' : undefined}
                        >
                          <option value="" disabled>
                            {t('book.placeholders.selectMode')}
                          </option>
                          {CARE_MODE_KEYS.map((key) => (
                            <option key={key} value={key}>
                              {t(`book.careModes.${key}`)}
                            </option>
                          ))}
                        </select>
                        <FieldError
                          id="error-careMode"
                          message={errors.careMode ? t(`book.errors.${errors.careMode}`) : ''}
                        />
                      </label>
                    </div>
                  </fieldset>

                  <fieldset className="space-y-3.5">
                    <SectionLegend icon={LuCalendarDays}>{t('book.sections.appointmentPreferences')}</SectionLegend>

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <label className="block">
                        <span className={labelClass}>
                          {t('book.fields.preferredDate')}
                          <RequiredMark />
                        </span>
                        <input
                          type="date"
                          name="preferredDate"
                          value={form.preferredDate}
                          onChange={(event) => updateField('preferredDate', event.target.value)}
                          className={getInputClass(Boolean(errors.preferredDate))}
                          aria-invalid={Boolean(errors.preferredDate)}
                          aria-describedby={errors.preferredDate ? 'error-preferredDate' : undefined}
                        />
                        <FieldError
                          id="error-preferredDate"
                          message={errors.preferredDate ? t(`book.errors.${errors.preferredDate}`) : ''}
                        />
                      </label>

                      <label className="block">
                        <span className={labelClass}>
                          {t('book.fields.preferredTime')}
                          <RequiredMark />
                        </span>
                        <input
                          type="time"
                          name="preferredTime"
                          value={form.preferredTime}
                          onChange={(event) => updateField('preferredTime', event.target.value)}
                          className={getInputClass(Boolean(errors.preferredTime))}
                          aria-invalid={Boolean(errors.preferredTime)}
                          aria-describedby={errors.preferredTime ? 'error-preferredTime' : undefined}
                        />
                        <FieldError
                          id="error-preferredTime"
                          message={errors.preferredTime ? t(`book.errors.${errors.preferredTime}`) : ''}
                        />
                      </label>
                    </div>
                  </fieldset>

                  <fieldset className="space-y-3.5">
                    <SectionLegend icon={LuMessageSquareText}>{t('book.sections.additionalInformation')}</SectionLegend>

                    <label className="block">
                      <span className={labelClass}>
                        {t('book.fields.notes')}{' '}
                        <span className="font-normal text-neutral-400">{t('book.fields.notesOptional')}</span>
                      </span>
                      <textarea
                        name="notes"
                        rows={3}
                        value={form.notes}
                        onChange={(event) => updateField('notes', event.target.value)}
                        className={`${getInputClass(false)} resize-none`}
                        placeholder={t('book.placeholders.notes')}
                      />
                    </label>
                  </fieldset>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-teal-brand px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-teal-dark"
                  >
                    <LuHeartHandshake className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    {t('book.submitButton')}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
