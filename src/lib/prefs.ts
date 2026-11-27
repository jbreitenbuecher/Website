import { useEffect, useState } from 'react'
import type { Locale } from '@/config'

export type Theme = 'light' | 'dark'

function initialTheme(): Theme {
  const s = localStorage.getItem('theme')
  if (s === 'light' || s === 'dark') return s
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function initialLocale(): Locale {
  const s = localStorage.getItem('locale')
  if (s === 'de' || s === 'en') return s
  return navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en'
}

/** Sprache & Farbschema, seitenübergreifend in localStorage gespeichert (technisch notwendig, keine Einwilligung nötig). */
export function usePrefs() {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [locale, setLocale] = useState<Locale>(initialLocale)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = locale
    localStorage.setItem('locale', locale)
  }, [locale])

  return { theme, setTheme, locale, setLocale }
}
