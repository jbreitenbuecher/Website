import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@/index.css'
import { Layout } from '@/components/Layout'
import { Datenschutz } from '@/pages/Datenschutz'

const title = (l: 'de' | 'en') => (l === 'de' ? 'Datenschutz' : 'Privacy policy')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Layout title={title}>{(locale) => <Datenschutz locale={locale} />}</Layout>
  </StrictMode>,
)
