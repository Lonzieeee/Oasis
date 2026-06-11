import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LuChevronDown, LuLanguages } from 'react-icons/lu'
import { LANGUAGES, TRANSLATED_LANGUAGES } from '../i18n/languages'

export default function LanguageSelector({ className = '' }) {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  const selected =
    LANGUAGES.find((language) => language.code === i18n.language) ?? LANGUAGES[0]

  useEffect(() => {
    if (!open) return

    const handleClickOutside = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  const handleSelect = (language) => {
    i18n.changeLanguage(language.code)
    setOpen(false)
  }

  return (
    <div ref={containerRef} className={['relative', className].join(' ')}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={[
          'flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border bg-white px-4 py-2.5 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors xl:w-auto',
          !TRANSLATED_LANGUAGES.has(selected.code)
            ? 'border-purple-brand/40 text-purple-brand hover:border-purple-brand'
            : 'border-neutral-200 text-neutral-800 hover:border-teal-brand hover:text-purple-brand',
        ].join(' ')}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t('language.select')}
      >
        <LuLanguages className="h-4 w-4 shrink-0 text-teal-brand" strokeWidth={1.75} aria-hidden="true" />
        <span>{selected.code}</span>
        <LuChevronDown
          className={['h-3.5 w-3.5 shrink-0 text-neutral-500 transition-transform', open ? 'rotate-180' : ''].join(
            ' ',
          )}
          strokeWidth={2}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('language.select')}
          className="absolute top-[calc(100%+0.375rem)] right-0 z-50 min-w-[11rem] overflow-hidden rounded-lg border border-neutral-200 bg-white py-1 shadow-lg shadow-purple-brand/10"
        >
          {LANGUAGES.map((language) => (
            <li key={language.code} role="option" aria-selected={selected.code === language.code}>
              <button
                type="button"
                onClick={() => handleSelect(language)}
                className={[
                  'flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors',
                  selected.code === language.code
                    ? 'bg-purple-brand/8 font-medium text-purple-brand'
                    : 'text-neutral-700 hover:bg-neutral-50 hover:text-purple-brand',
                ].join(' ')}
              >
                <span>{language.label}</span>
                {!TRANSLATED_LANGUAGES.has(language.code) && (
                  <span className="rounded-full bg-purple-brand/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-purple-brand uppercase">
                    {t('language.soon')}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
