import { useState } from 'react'
import { ArrowRight, Boxes, ChevronDown, DraftingCompass, Database, Mail, Network, Users } from 'lucide-react'
import { site, type Locale } from '@/config'
import { content, type Service } from '@/content'
import { useReveal } from '@/lib/useReveal'
import { ContactForm } from '@/components/ContactForm'
import { Bookings } from '@/components/Bookings'
import { LinkedInIcon } from '@/components/icons'

const serviceIcons: Record<Service['icon'], typeof Boxes> = {
  architecture: Boxes,
  data: Database,
  concept: DraftingCompass,
  integration: Network,
}

function SectionHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="reveal mb-12 max-w-2xl">
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-8 text-muted">{intro}</p>}
    </div>
  )
}

export function Home({ locale }: { locale: Locale }) {
  const t = content[locale]
  useReveal()

  return (
    <>
      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        />
        <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="grid items-center gap-12 md:grid-cols-[1.45fr_1fr] lg:gap-16">
          <div>
          <p className="reveal text-sm font-semibold uppercase tracking-[0.18em] text-accent">{t.hero.eyebrow}</p>
          <h1 className="reveal mt-5 max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>
          <p className="reveal mt-6 max-w-2xl text-lg leading-8 text-muted">{t.hero.lead}</p>

          {site.availability[locale] && (
            <p className="reveal mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {site.availability[locale]}
            </p>
          )}

          <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3.5 font-semibold text-brand-fg shadow-lg shadow-brand/20 transition hover:-translate-y-0.5">
              {t.hero.ctaPrimary} <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#projects" className="inline-flex items-center justify-center rounded-lg border border-line bg-card px-6 py-3.5 font-semibold transition hover:-translate-y-0.5 hover:border-brand/40">
              {t.hero.ctaSecondary}
            </a>
          </div>
          </div>

          <figure className="reveal relative mx-auto w-full max-w-xs md:max-w-sm">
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

          <dl className="reveal mt-16 grid gap-6 border-t border-line pt-10 sm:grid-cols-3">
            {t.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-bold text-brand">{s.value}</dd>
                <dd className="mt-1 text-sm text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* PROFIL */}
      <section id="about" className="surface-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHead title={t.about.title} />
            <div className="reveal space-y-5 text-lg leading-8 text-muted">
              {t.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          <dl className="reveal self-start divide-y divide-line rounded-2xl border border-line bg-card p-2 shadow-sm">
            {t.about.facts.map((f) => (
              <div key={f.label} className="p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-accent-text">{f.label}</dt>
                <dd className="mt-1.5 leading-7">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* LEISTUNGEN */}
      <section id="services" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead title={t.services.title} intro={t.services.intro} />
          <div className="grid gap-6 md:grid-cols-2">
            {t.services.items.map((s) => {
              const Icon = serviceIcons[s.icon]
              return (
                <article key={s.title} className="reveal group rounded-2xl border border-line bg-card p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand/10 text-brand">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 leading-7 text-muted">{s.text}</p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* KOMPETENZEN */}
      <section id="skills" className="surface-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead title={t.skills.title} intro={t.skills.intro} />
          <div className="grid gap-10 lg:grid-cols-3">
            {t.skills.groups.map((g) => (
              <div key={g.title} className="reveal">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent-text">{g.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <li key={i} className="rounded-md border border-line bg-card px-3 py-1.5 text-sm">{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJEKTE */}
      <Projects locale={locale} />

      {/* KONTAKT */}
      <section id="contact" className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHead title={t.contact.title} intro={t.contact.intro} />
            <ul className="reveal space-y-4">
              <li>
                <a href={`mailto:${site.email}`} className="group flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/10 text-brand"><Mail className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-sm text-muted">{t.contact.email}</span>
                    <span className="font-semibold group-hover:text-brand">{site.email}</span>
                  </span>
                </a>
              </li>
              {site.linkedin && (
                <li>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/10 text-brand"><LinkedInIcon className="h-5 w-5" /></span>
                    <span>
                      <span className="block text-sm text-muted">{t.contact.linkedin}</span>
                      <span className="font-semibold group-hover:text-brand">{site.name}</span>
                    </span>
                  </a>
                </li>
              )}
            </ul>
            <div className="reveal mt-10 rounded-2xl border border-line bg-card p-5">
              <h3 className="flex items-center gap-2 font-semibold">
                <Users className="h-5 w-5 text-brand" /> {t.contact.network.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{t.contact.network.text}</p>
            </div>
          </div>
          <div className="reveal rounded-2xl border border-line bg-card p-6 shadow-sm sm:p-8">
            <ContactForm locale={locale} />
          </div>
        </div>
        {site.bookingsUrl && (
          <div className="mx-auto mt-16 max-w-6xl px-5">
            <Bookings locale={locale} />
          </div>
        )}
      </section>
    </>
  )
}

function Projects({ locale }: { locale: Locale }) {
  const t = content[locale].projects
  const [showAll, setShowAll] = useState(false)
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const visible = showAll ? t.items : t.items.slice(0, 4)

  return (
    <section id="projects" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead title={t.title} intro={t.intro} />
        <div className="grid gap-5 md:grid-cols-2">
          {visible.map((p, i) => {
            const open = openIdx === i
            return (
              <article key={p.title} className="reveal is-visible flex flex-col rounded-2xl border border-line bg-card p-6">
                <div className="flex items-center justify-between gap-3 text-xs font-medium">
                  <span className="rounded-full bg-brand/10 px-2.5 py-1 text-brand">{p.period}</span>
                  <span className="text-right text-muted">{p.industry}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{t.labels.role}: {p.role}</p>
                <p className="mt-4 leading-7 text-muted">{p.result}</p>
                {open && (
                  <dl className="mt-4 space-y-3 border-t border-line pt-4 text-sm leading-6">
                    <div><dt className="font-semibold">{t.labels.challenge}</dt><dd className="text-muted">{p.challenge}</dd></div>
                    <div><dt className="font-semibold">{t.labels.solution}</dt><dd className="text-muted">{p.solution}</dd></div>
                  </dl>
                )}
                <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
                  <ul className="flex flex-wrap gap-1.5">
                    {p.tech.map((x) => <li key={x} className="rounded bg-subtle px-2 py-0.5 text-xs">{x}</li>)}
                  </ul>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(open ? null : i)}
                    aria-expanded={open}
                    className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
                  >
                    {open ? t.labels.less : t.labels.more}
                    <ChevronDown className={`h-4 w-4 transition ${open ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
        {t.items.length > 4 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => { setShowAll(!showAll); setOpenIdx(null) }}
              className="rounded-lg border border-line bg-card px-5 py-2.5 font-medium transition hover:border-brand/40"
            >
              {showAll ? t.labels.showLess : t.labels.showAll}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
