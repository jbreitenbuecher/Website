import { useState, type FormEvent } from 'react'
import { CircleCheck, Send } from 'lucide-react'
import { site, type Locale } from '@/config'
import { content } from '@/content'
import { withLink } from '@/lib/richText'

type Status = 'idle' | 'sending' | 'success' | 'error'

const input =
  'mt-1.5 block w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-fg placeholder:text-muted/60 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20'

/**
 * Kontaktformular – versendet über Web3Forms (https://web3forms.com) an die beim Access Key hinterlegte Mailadresse.
 * Spam-Schutz: Honeypot-Feld "botcheck" (für Menschen unsichtbar).
 */
export function ContactForm({ locale }: { locale: Locale }) {
  const t = content[locale].contact.form
  const [status, setStatus] = useState<Status>('idle')
  const configured = Boolean(site.web3formsAccessKey)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (data.botcheck) return // Bot erkannt
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.web3formsAccessKey,
          subject: `Anfrage über ${site.domain}: ${data.name}`,
          from_name: site.brand,
          name: data.name,
          email: data.email,
          company: data.company || '-',
          message: data.message,
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (res.ok && json.success) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex flex-col items-center gap-3 py-10 text-center">
        <CircleCheck className="h-12 w-12 text-emerald-500" />
        <p className="text-lg font-medium">{t.success}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {!configured && (
        <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm">
          {t.notConfigured}{' '}
          <a href={`mailto:${site.email}`} className="font-medium underline">{site.email}</a>
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          {t.name}
          <input name="name" required autoComplete="name" maxLength={120} className={input} />
        </label>
        <label className="block text-sm font-medium">
          {t.email}
          <input name="email" type="email" required autoComplete="email" maxLength={200} className={input} />
        </label>
      </div>
      <label className="block text-sm font-medium">
        {t.company}
        <input name="company" autoComplete="organization" maxLength={200} className={input} />
      </label>
      <label className="block text-sm font-medium">
        {t.message}
        <textarea name="message" required rows={5} maxLength={5000} className={`${input} resize-y`} />
      </label>

      {/* Honeypot gegen Spam-Bots */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <label className="flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-[var(--brand)]" />
        <span>
          {withLink(
            t.privacy,
            <a href={`${import.meta.env.BASE_URL}datenschutz/`} className="text-accent-text underline decoration-accent underline-offset-2">{t.privacyLink}</a>,
          )}
        </span>
      </label>

      {status === 'error' && (
        <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm">
          {t.error} <a href={`mailto:${site.email}`} className="font-medium underline">{site.email}</a>
        </p>
      )}

      <button
        type="submit"
        disabled={!configured || status === 'sending'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3.5 font-semibold text-brand-fg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        <Send className="h-4 w-4" />
        {status === 'sending' ? t.sending : t.submit}
      </button>
    </form>
  )
}
