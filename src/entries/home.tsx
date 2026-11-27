import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@/index.css'
import { Layout } from '@/components/Layout'
import { Home } from '@/pages/Home'

const title = undefined

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Layout title={title}>{(locale) => <Home locale={locale} />}</Layout>
  </StrictMode>,
)
