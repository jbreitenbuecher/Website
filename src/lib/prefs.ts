import { useEffect, useState } from 'react'
import type { Locale } from '@/config'

function initialLocale(): Locale {
  const s = localStorage.getItem('locale')
  if (s === 'de' || s === 'en') return s
  return navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en'
}

/** Sprache, seitenübergreifend in localStorage gespeichert (technisch notwendig, keine Einwilligung nötig). */
export function usePrefs() {
  const [locale, setLocale] = useState<Locale>(initialLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    localStorage.setItem('locale', locale)
  }, [locale])

  return { locale, setLocale }
}
