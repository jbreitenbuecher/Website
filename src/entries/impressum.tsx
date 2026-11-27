import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@/index.css'
import { Layout } from '@/components/Layout'
import { Impressum } from '@/pages/Impressum'

const title = (l: 'de' | 'en') => (l === 'de' ? 'Impressum' : 'Legal notice')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Layout title={title}>{(locale) => <Impressum locale={locale} />}</Layout>
  </StrictMode>,
)
