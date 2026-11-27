import type { ReactNode } from 'react'

/** Ersetzt den Platzhalter {link} in einem Text durch ein React-Element. */
export function withLink(text: string, link: ReactNode) {
  const [before, after] = text.split('{link}')
  return <>{before}{link}{after}</>
}
