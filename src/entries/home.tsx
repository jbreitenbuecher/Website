import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@/index.css'
import { Layout } from '@/components/Layout'
import { Home } from '@/pages/Home'
import { ComingSoon } from '@/pages/ComingSoon'
import { useLaunched } from '@/lib/launch'
import type { Locale } from '@/config'

const title = undefined

function Start({ locale }: { locale: Locale }) {
  return useLaunched() ? <Home locale={locale} /> : <ComingSoon locale={locale} />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Layout title={title}>{(locale) => <Start locale={locale} />}</Layout>
  </StrictMode>,
)
