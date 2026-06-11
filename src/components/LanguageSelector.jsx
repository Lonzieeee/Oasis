import { useEffect, useRef, useState } from 'react'
import { LuChevronDown, LuLanguages } from 'react-icons/lu'

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'luo', label: 'Luo' },
  { code: 'gusii', label: 'Abagusii' },
  { code: 'luyhia', label: 'Luhya' },
  { code: 'sw', label: 'Swahili' },
]

export default function LanguageSelector({ className = '' }) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(LANGUAGES[0])
  const containerRef = useRef(null)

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

  return (
    <div ref={containerRef} className={['relative', className].join(' ')}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-[11px] font-medium tracking-[0.08em] text-neutral-800 uppercase transition-colors hover:border-teal-brand hover:text-purple-brand xl:w-auto"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select language"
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
          aria-label="Languages"
          className="absolute top-[calc(100%+0.375rem)] right-0 z-50 min-w-[10.5rem] overflow-hidden rounded-lg border border-neutral-200 bg-white py-1 shadow-lg shadow-purple-brand/10"
        >
          {LANGUAGES.map((language) => (
            <li key={language.code} role="option" aria-selected={selected.code === language.code}>
              <button
                type="button"
                onClick={() => {
                  setSelected(language)
                  setOpen(false)
                }}
                className={[
                  'flex w-full items-center px-4 py-2.5 text-left text-sm transition-colors',
                  selected.code === language.code
                    ? 'bg-purple-brand/8 font-medium text-purple-brand'
                    : 'text-neutral-700 hover:bg-neutral-50 hover:text-purple-brand',
                ].join(' ')}
              >
                {language.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
