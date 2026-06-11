import { useState } from 'react'
import { LuCircleCheck, LuMail, LuMapPin, LuPhone, LuUser } from 'react-icons/lu'
import { ABOUT_HERO_IMAGE } from '../../constants/assets'
import { useInView } from '../../hooks/useInView'

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

const inputBaseClass =
  'w-full rounded-lg border bg-neutral-50 px-4 py-3 text-sm text-neutral-800 outline-none transition-colors placeholder:text-neutral-400 focus:bg-white focus:ring-2'

function getInputClass(hasError) {
  return [
    inputBaseClass,
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-400/20'
      : 'border-neutral-200 focus:border-teal-brand focus:ring-teal-brand/15',
  ].join(' ')
}

function validateContactForm(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Name is required.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Enter at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (values.phone.trim() && !/^[\d\s+()-]{7,}$/.test(values.phone.trim())) {
    errors.phone = 'Enter a valid phone number.'
  }

  if (!values.message.trim()) {
    errors.message = 'Message is required.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return errors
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

export default function ContactSection() {
  const [sectionRef, inView] = useInView({ threshold: 0.08, rootMargin: '0px 0px -5% 0px' })
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setFormError('')

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setFormError('')

    const validationErrors = validateContactForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setFormError('Please correct the highlighted fields before sending your message.')
      const firstField = Object.keys(validationErrors)[0]
      document.getElementById(`contact-${firstField}`)?.focus()
      return
    }

    setErrors({})
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={sectionRef} className="bg-neutral-100">
      <div className="relative h-[38vh] min-h-[240px] overflow-hidden sm:h-[42vh] md:h-[46vh] lg:min-h-[320px]">
        <img
          src={ABOUT_HERO_IMAGE}
          alt="Healthcare professional at Oasis Hospital"
          className="h-full w-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/10 via-transparent to-neutral-100" />
      </div>

      <div className="relative z-10 -mt-20 px-4 pb-16 sm:-mt-24 sm:pb-20 md:-mt-28 md:pb-24">
        <div
          className={[
            'reveal-up mx-auto w-full max-w-4xl bg-white p-6 shadow-[0_16px_40px_rgba(88,44,131,0.12)] sm:p-8 md:p-10 lg:p-12',
            inView ? 'in-view' : '',
          ].join(' ')}
        >
          <header className="text-center">
            <h1 className="font-serif text-[clamp(1.75rem,3vw+0.5rem,2.5rem)] font-medium text-purple-brand">
              Contact Us
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-neutral-600 sm:text-[15px] md:text-base">
              Reach out to our care team for appointments, questions, or support with mental health
              services. We are here to help you access compassionate, clinician-guided care.
            </p>
          </header>

          {submitted ? (
            <div className="mt-8 flex flex-col items-center rounded-xl border border-teal-brand/25 bg-teal-brand/5 px-6 py-10 text-center sm:mt-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-brand/15 text-teal-brand">
                <LuCircleCheck className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <p className="mt-4 font-serif text-xl font-medium text-purple-brand">Message received</p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-600">
                Thank you for contacting Oasis Healthcare Group. A member of our team will respond
                as soon as possible.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5 sm:mt-10" noValidate>
              {formError && (
                <p
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  role="alert"
                >
                  {formError}
                </p>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                <div className="block">
                  <label htmlFor="contact-name" className="sr-only">
                    Your name
                  </label>
                  <div className="relative">
                    <LuUser
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`${getInputClass(errors.name)} pl-10`}
                    />
                  </div>
                  <FieldError id="contact-name-error" message={errors.name} />
                </div>

                <div className="block">
                  <label htmlFor="contact-email" className="sr-only">
                    Email address
                  </label>
                  <div className="relative">
                    <LuMail
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter a valid email address"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`${getInputClass(errors.email)} pl-10`}
                    />
                  </div>
                  <FieldError id="contact-email-error" message={errors.email} />
                </div>

                <div className="block sm:col-span-2 lg:col-span-1">
                  <label htmlFor="contact-phone" className="sr-only">
                    Telephone number
                  </label>
                  <div className="relative">
                    <LuPhone
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Telephone number"
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      className={`${getInputClass(errors.phone)} pl-10`}
                    />
                  </div>
                  <FieldError id="contact-phone-error" message={errors.phone} />
                </div>
              </div>

              <div className="block">
                <label htmlFor="contact-message" className="sr-only">
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Enter your message"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${getInputClass(errors.message)} min-h-[8.5rem] resize-y`}
                />
                <FieldError id="contact-message-error" message={errors.message} />
              </div>

              <div className="flex justify-start pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-10 items-center justify-center rounded-lg border-2 border-teal-brand bg-transparent px-6 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-black uppercase transition-colors duration-200 hover:border-purple-brand hover:text-purple-brand"
                >
                  Send Message
                </button>
              </div>
            </form>
          )}

          <div className="mt-8 grid gap-4 border-t border-neutral-100 pt-8 sm:grid-cols-3 sm:gap-6">
            <div className="flex items-start gap-3 text-sm text-neutral-600">
              <LuMapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" strokeWidth={1.75} aria-hidden="true" />
              <span>Kisii, Kenya</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-neutral-600">
              <LuMail className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" strokeWidth={1.75} aria-hidden="true" />
              <a
                href="mailto:support@oasishealthcare.org"
                className="transition-colors hover:text-purple-brand"
              >
                support@oasishealthcare.org
              </a>
            </div>
            <div className="flex items-start gap-3 text-sm text-neutral-600">
              <LuPhone className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" strokeWidth={1.75} aria-hidden="true" />
              <a href="tel:+254700000000" className="transition-colors hover:text-purple-brand">
                +254 700 000 000
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
