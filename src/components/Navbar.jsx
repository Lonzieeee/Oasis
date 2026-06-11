import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import { LOGO_URL } from '../constants/assets'
import { useActiveSection } from '../hooks/useActiveSection'
import LanguageSelector from './LanguageSelector'

const NAV_LINKS = [
  { labelKey: 'nav.home', to: '/', sectionId: 'home' },
  { labelKey: 'nav.about', to: '/about', sectionId: 'about-page' },
  { labelKey: 'nav.technology', to: '/technology', sectionId: 'technology-page' },
  { labelKey: 'nav.contact', to: '/contact', sectionId: 'contact-page' },
]

function NavLink({ label, to, active, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={[
        'relative text-[12px] font-medium tracking-[0.1em] uppercase transition-colors duration-200 xl:text-[13px] xl:tracking-[0.12em]',
        active
          ? 'text-purple-brand after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:bg-teal-brand'
          : 'text-neutral-700 hover:text-purple-brand',
      ].join(' ')}
    >
      {label}
    </Link>
  )
}

function BookAppointmentButton({ className = '', label }) {
  return (
    <span
      aria-disabled="true"
      className={[
        'inline-flex min-h-11 cursor-default items-center justify-center rounded-lg border-2 border-teal-brand bg-transparent px-5 py-2.5 text-[11px] font-semibold leading-none tracking-[0.12em] text-black uppercase select-none',
        className,
      ].join(' ')}
    >
      {label}
    </span>
  )
}

export default function Navbar() {
  const { t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const activeId = useActiveSection(isHome ? ['home', 'services', 'appointment'] : [])
  const closeMenu = () => setMenuOpen(false)

  function isLinkActive(link) {
    if (link.sectionId === 'about-page') return pathname === '/about'
    if (link.sectionId === 'technology-page') return pathname === '/technology'
    if (link.sectionId === 'contact-page') return pathname === '/contact'
    if (!isHome) return false
    if (link.sectionId === 'home') return activeId === 'home'
    return activeId === link.sectionId
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-100 bg-white/95 backdrop-blur-md">
      <nav
        className="safe-px mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-3 py-3 sm:gap-4 sm:py-3.5 md:px-6 md:py-4 xl:grid-cols-[1fr_auto_1fr] xl:px-10"
        aria-label={t('nav.mainNav')}
      >
        <Link to="/" className="shrink-0 justify-self-start" onClick={closeMenu}>
          <img
            src={LOGO_URL}
            alt={t('common.logoAlt')}
            className="h-8 w-auto sm:h-9 md:h-10 xl:h-11"
            width={150}
            height={40}
          />
        </Link>

        <ul className="hidden items-center justify-center gap-5 xl:flex xl:gap-8 2xl:gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.labelKey}>
              <NavLink
                label={t(link.labelKey)}
                to={link.to}
                active={isLinkActive(link)}
                onClick={closeMenu}
              />
            </li>
          ))}
        </ul>

        <div className="hidden items-center justify-end gap-3 justify-self-end xl:flex">
          <LanguageSelector />
          <BookAppointmentButton label={t('nav.bookAppointment')} />
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center justify-self-end rounded-lg text-purple-brand xl:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={[
          'safe-px safe-pb max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-neutral-100 bg-white xl:hidden',
          menuOpen ? 'block' : 'hidden',
        ].join(' ')}
      >
        <ul className="flex flex-col md:px-2">
          {NAV_LINKS.map((link) => (
            <li key={link.labelKey}>
              <Link
                to={link.to}
                onClick={closeMenu}
                className={[
                  'block min-h-11 py-3 text-sm font-medium tracking-[0.1em] uppercase',
                  isLinkActive(link) ? 'text-purple-brand' : 'text-neutral-700',
                ].join(' ')}
              >
                {t(link.labelKey)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-2 flex flex-col items-stretch gap-3 border-t border-neutral-100 pt-4 md:max-w-sm md:px-2">
          <LanguageSelector />
          <BookAppointmentButton className="w-full" label={t('nav.bookAppointment')} />
        </div>
      </div>
    </header>
  )
}
