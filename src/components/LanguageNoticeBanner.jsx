import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LuLanguages, LuX } from 'react-icons/lu'
import { LANGUAGES, TRANSLATED_LANGUAGES } from '../i18n/languages'

export default function LanguageNoticeBanner() {
  const { t, i18n } = useTranslation()
  const [dismissed, setDismissed] = useState(false)

  const selected = LANGUAGES.find((language) => language.code === i18n.language)
  const isPreviewLanguage = selected && !TRANSLATED_LANGUAGES.has(selected.code)

  useEffect(() => {
    setDismissed(false)
  }, [i18n.language])

  if (!isPreviewLanguage || dismissed) {
    return null
  }

  return (
    <aside
      className="language-notice-popup fixed right-4 bottom-4 z-[60] w-[min(calc(100vw-2rem),17.5rem)]"
      role="status"
      aria-live="polite"
      aria-label={t('language.previewBanner', { language: selected.label })}
    >
      <div className="rounded-xl border border-neutral-200 bg-white/95 p-3.5 shadow-lg shadow-neutral-900/8 backdrop-blur-sm">
        <div className="mb-2 flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <LuLanguages className="h-3.5 w-3.5 shrink-0 text-neutral-500" strokeWidth={1.75} aria-hidden="true" />
            <p className="text-[13px] font-medium leading-snug text-neutral-900">
              {t('language.previewTitle', { language: selected.label })}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="-mt-0.5 -mr-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
            aria-label={t('language.dismiss')}
          >
            <LuX className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <p className="text-[11px] leading-relaxed text-neutral-600">
          {t('language.previewBanner', { language: selected.label })}
        </p>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-neutral-100 pt-2.5 text-[10px] font-medium tracking-wide text-neutral-500 uppercase">
          <button
            type="button"
            onClick={() => i18n.changeLanguage('en')}
            className="transition-colors hover:text-purple-brand"
          >
            {t('language.switchToEnglish')}
          </button>
          <span aria-hidden="true" className="text-neutral-300">
            ·
          </span>
          <button
            type="button"
            onClick={() => i18n.changeLanguage('sw')}
            className="transition-colors hover:text-purple-brand"
          >
            {t('language.switchToSwahili')}
          </button>
        </div>
      </div>
    </aside>
  )
}
