import { useState } from 'react'
import { CalendarCheck } from 'lucide-react'
import { site, type Locale } from '@/config'
import { content } from '@/content'
import { withLink } from '@/lib/richText'

/**
 * Microsoft Bookings – Zwei-Klick-Lösung: Das iframe (und damit Microsoft-Inhalte)
 * wird erst nach aktivem Klick des Besuchers geladen.
 */
export function Bookings({ locale }: { locale: Locale }) {
  const t = content[locale].contact.bookings
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="reveal rounded-2xl border border-line bg-card p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/10 text-brand"><CalendarCheck className="h-5 w-5" /></span>
        <div>
          <h3 className="text-xl font-semibold">{t.title}</h3>
          <p className="text-muted">{t.text}</p>
        </div>
      </div>
      {loaded ? (
        <iframe
          src={site.bookingsUrl}
          title={t.title}
          className="mt-6 h-[760px] w-full rounded-xl border border-line bg-white"
          loading="lazy"
        />
      ) : (
        <div className="mt-6 flex flex-col items-start gap-4 rounded-xl border border-dashed border-line bg-bg p-6 text-sm text-muted">
          <p>
            {withLink(
              t.consent,
              <a href={`${import.meta.env.BASE_URL}datenschutz/#bookings`} className="text-brand underline underline-offset-2">
                {content[locale].footer.privacy}
              </a>,
            )}
          </p>
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="rounded-lg bg-brand px-5 py-2.5 font-semibold text-brand-fg transition hover:opacity-90"
          >
            {t.button}
          </button>
        </div>
      )}
    </div>
  )
}
