import { useEffect, useState } from 'react'

/** Go-live der vollständigen Website: 1. Januar 2027, 00:00 Uhr deutscher Zeit (MEZ = UTC+1). */
export const LAUNCH_AT = new Date('2027-01-01T00:00:00+01:00').getTime()

/** Lokal (npm run dev) lässt sich die echte Seite vorab mit ?preview ansehen. */
const devPreview = import.meta.env.DEV && new URLSearchParams(window.location.search).has('preview')

const MAX_TIMEOUT = 2_147_483_647 // setTimeout-Grenze (~24,8 Tage)

/** true, sobald der Go-live-Zeitpunkt erreicht ist; schaltet in offenen Tabs automatisch um. */
export function useLaunched() {
  const [launched, setLaunched] = useState(() => devPreview || Date.now() >= LAUNCH_AT)

  useEffect(() => {
    if (launched) return
    const ms = LAUNCH_AT - Date.now()
    if (ms > MAX_TIMEOUT) return
    const id = window.setTimeout(() => setLaunched(true), Math.max(0, ms))
    return () => window.clearTimeout(id)
  }, [launched])

  return launched
}
