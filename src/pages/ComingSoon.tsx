import { useEffect, useState } from 'react'
import { Mail } from 'lucide-react'
import { site, type Locale } from '@/config'
import { content } from '@/content'
import { LAUNCH_AT } from '@/lib/launch'
import { ContactForm } from '@/components/ContactForm'
import { LinkedInIcon } from '@/components/icons'

function useCountdown() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])
  const s = Math.max(0, Math.floor((LAUNCH_AT - now) / 1000))
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 }
}

export function ComingSoon({ locale }: { locale: Locale }) {
  const t = content[locale].comingSoon
  const c = content[locale].contact
  const left = useCountdown()
  const units = [
    { v: left.days, l: t.units.days },
    { v: left.hours, l: t.units.hours },
    { v: left.minutes, l: t.units.minutes },
    { v: left.seconds, l: t.units.seconds },
  ]

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-20 pb-16 md:grid-cols-[1.45fr_1fr] md:pt-28 md:pb-24 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">{t.eyebrow}</p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">{t.title}</h1>
            <p className="mt-4 text-xl font-medium">
              {site.name} · <span className="text-muted">{t.role}</span>
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{t.lead}</p>

            <p className="mt-10 text-sm font-semibold uppercase tracking-wider text-accent">{t.launch}</p>
            <dl className="mt-4 grid max-w-md grid-cols-4 gap-3" aria-live="off">
              {units.map((u) => (
                <div key={u.l} className="rounded-xl border border-line bg-card px-2 py-4 text-center">
                  <dd className="text-3xl font-bold tabular-nums text-brand">{String(u.v).padStart(2, '0')}</dd>
                  <dt className="mt-1 text-xs text-muted">{u.l}</dt>
                </div>
              ))}
            </dl>
          </div>

          <figure className="relative mx-auto w-full max-w-xs md:max-w-sm">
            <div aria-hidden className="absolute -right-3 -bottom-3 h-full w-full rounded-2xl border-2 border-accent" />
            <img
              src={`${import.meta.env.BASE_URL}portrait.jpg`}
              alt={site.name}
              width={1000}
              height={1250}
              className="relative aspect-[4/5] w-full rounded-2xl object-cover object-top shadow-2xl"
            />
          </figure>
        </div>
      </section>

      <section id="contact" className="surface-cream py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{t.contactTitle}</h2>
            <p className="mt-4 text-lg leading-8 text-muted">{t.contactIntro}</p>
            <ul className="mt-8 space-y-4">
              <li>
                <a href={`mailto:${site.email}`} className="group flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-fg/10 text-fg"><Mail className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-sm text-muted">{c.email}</span>
                    <span className="font-semibold underline-offset-4 group-hover:underline">{site.email}</span>
                  </span>
                </a>
              </li>
              {site.linkedin && (
                <li>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-fg/10 text-fg"><LinkedInIcon className="h-5 w-5" /></span>
                    <span>
                      <span className="block text-sm text-muted">{c.linkedin}</span>
                      <span className="font-semibold underline-offset-4 group-hover:underline">{site.name}</span>
                    </span>
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-card p-6 shadow-sm sm:p-8">
            <ContactForm locale={locale} />
          </div>
        </div>
      </section>
    </>
  )
}
