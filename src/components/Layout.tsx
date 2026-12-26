import { useEffect, useState, type ReactNode } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { site, type Locale } from '@/config'
import { content } from '@/content'
import { usePrefs } from '@/lib/prefs'
import { useLaunched } from '@/lib/launch'

const BASE = import.meta.env.BASE_URL

export function Logo() {
  return (
    <a href={BASE} className="flex items-center gap-2.5 font-semibold tracking-tight" aria-label={site.brand}>
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-sm font-bold text-brand-fg">JB</span>
      <span className="hidden sm:inline">
        Breitenbücher <span className="font-normal text-muted">Consulting</span>
      </span>
    </a>
  )
}

export function Layout({ title, children }: { title?: (l: Locale) => string; children: (locale: Locale) => ReactNode }) {
  const { locale, setLocale } = usePrefs()
  const [open, setOpen] = useState(false)
  const launched = useLaunched()
  const t = content[locale]

  useEffect(() => {
    document.title = title
      ? `${title(locale)} | ${site.brand}`
      : launched
        ? `${site.brand} | SAP PLM, ERP & Produktdaten`
        : `${site.brand} | ${locale === 'de' ? 'Bald online' : 'Coming soon'}`
  }, [locale, title, launched])

  const links = [
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#skills', label: t.nav.skills },
    { href: '#projects', label: t.nav.projects },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-brand focus:px-3 focus:py-2 focus:text-brand-fg">
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <Logo />
          {launched && (
          <nav className="hidden items-center gap-7 md:flex" aria-label="Hauptnavigation">
            {links.slice(0, -1).map((l) => (
              <a key={l.href} href={`${BASE}${l.href}`} className="text-sm text-muted transition hover:text-fg">
                {l.label}
              </a>
            ))}
          </nav>
          )}
          <div className="flex items-center gap-2">
            {launched && (
            <a
              href={`${BASE}#contact`}
              className="hidden items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-brand-fg transition hover:brightness-110 sm:inline-flex"
            >
              {t.nav.contact} <ArrowRight className="h-4 w-4" />
            </a>
            )}
            <button
              type="button"
              onClick={() => setLocale(locale === 'de' ? 'en' : 'de')}
              className="rounded-md px-2.5 py-1.5 text-sm font-medium text-muted transition hover:bg-subtle hover:text-fg"
              aria-label={t.ui.toggleLang}
            >
              {locale === 'de' ? 'EN' : 'DE'}
            </button>
            {launched && (
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="rounded-md p-2 text-muted transition hover:bg-subtle hover:text-fg md:hidden"
              aria-label={t.nav.menu}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            )}
          </div>
        </div>
        {launched && open && (
          <nav className="border-t border-line bg-bg px-5 py-3 md:hidden" aria-label="Mobile Navigation">
            {links.map((l) => (
              <a key={l.href} href={`${BASE}${l.href}`} onClick={() => setOpen(false)} className="block py-2.5 text-muted hover:text-fg">
                {l.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main" className="flex-1">{children(locale)}</main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.brand}
          </p>
          <nav className="flex gap-6" aria-label="Rechtliches">
            <a href={`${BASE}impressum/`} className="hover:text-fg">{t.footer.imprint}</a>
            <a href={`${BASE}datenschutz/`} className="hover:text-fg">{t.footer.privacy}</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
