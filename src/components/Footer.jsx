import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { LuMail, LuMapPin, LuPhone } from 'react-icons/lu'
import { LOGO_URL } from '../constants/assets'

const QUICK_LINKS = [
  { labelKey: 'nav.home', to: '/' },
  { labelKey: 'footer.aboutUs', to: '/about' },
  { labelKey: 'footer.services', to: '/#services' },
  { labelKey: 'nav.contact', to: '/contact' },
  { labelKey: 'nav.technology', to: '/technology' },
  { labelKey: 'footer.requestAppointment', to: '/#appointment' },
]

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-neutral-200/80 bg-[#fafafa]">
      <div className="safe-px safe-pb mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 md:px-6 lg:px-10">
        <div className="grid gap-10 sm:gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-14">
          <div className="md:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center">
              <img
                src={LOGO_URL}
                alt={t('common.logoAlt')}
                className="h-9 w-auto sm:h-10"
                width={150}
                height={40}
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-600">
              {t('footer.description')}
            </p>
          </div>

          <nav aria-label={t('footer.quickLinks')}>
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.14em] text-purple-brand uppercase">
              {t('footer.quickLinks')}
            </h3>

            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.labelKey}>
                  <Link
                    to={link.to}
                    className="text-sm text-neutral-600 transition-colors duration-200 hover:text-purple-brand"
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.14em] text-purple-brand uppercase">
              {t('footer.contactSupport')}
            </h3>

            <ul className="space-y-3 text-sm text-neutral-600">
              <li className="flex items-start gap-2.5">
                <LuMapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" aria-hidden="true" />
                <span>{t('footer.location')}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <LuMail className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" aria-hidden="true" />
                <a
                  href="mailto:support@oasishealthcare.org"
                  className="transition-colors duration-200 hover:text-purple-brand"
                >
                  support@oasishealthcare.org
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <LuPhone className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" aria-hidden="true" />
                <a
                  href="tel:+254700000000"
                  className="transition-colors duration-200 hover:text-purple-brand"
                >
                  +254 700 000 000
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-neutral-200 pt-6 text-center text-xs text-neutral-500 sm:mt-12 sm:flex-row sm:text-left">
          <p>
            &copy; {year} {t('footer.rights')}
          </p>
          <p className="tracking-wide text-neutral-400">{t('footer.tagline')}</p>
        </div>
      </div>
    </footer>
  )
}
