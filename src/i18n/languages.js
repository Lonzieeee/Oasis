export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'sw', label: 'Swahili' },
  { code: 'luo', label: 'Luo' },
  { code: 'gusii', label: 'Abagusii' },
  { code: 'luyhia', label: 'Luhya' },
]

export const SUPPORTED_LANGUAGES = LANGUAGES.map((language) => language.code)

export const TRANSLATED_LANGUAGES = new Set(['en', 'sw'])
