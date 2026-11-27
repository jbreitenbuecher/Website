/**
 * Zentrale Konfiguration – alle persönlichen und rechtlichen Angaben an EINER Stelle.
 * Offene Punkte sind mit "TODO" markiert (`npm run todo` listet sie auf).
 */
export const site = {
  name: 'Johann Breitenbücher',
  brand: 'Breitenbücher Consulting',
  domain: 'breitenbuecher-consulting.de',
  url: 'https://breitenbuecher-consulting.de',

  /** Kontakt-E-Mail (wird im Impressum und im Kontaktbereich angezeigt) */
  email: 'kontakt@breitenbuecher-consulting.de', // TODO: Adresse bestätigen / einrichten

  /** LinkedIn-Profil – leer lassen, um den Link auszublenden */
  linkedin: '', // TODO: z. B. 'https://www.linkedin.com/in/dein-profil/'

  /**
   * Microsoft-Bookings-Seite (wird nach Einwilligung als iframe eingebettet).
   * Leer lassen, solange es noch keine Buchungsseite gibt – dann wird der Bereich ausgeblendet.
   * Format z. B. 'https://outlook.office.com/book/DeineSeite@breitenbuecher-consulting.de/'
   */
  bookingsUrl: '', // TODO: Bookings-URL eintragen, sobald vorhanden

  /**
   * Kontaktformular über Web3Forms (https://web3forms.com).
   * Access Key dort kostenlos mit der Ziel-Mailadresse erzeugen – Nachrichten gehen an diese Adresse.
   * Der Key ist öffentlich und darf im Code stehen.
   */
  web3formsAccessKey: '', // TODO: Access Key eintragen

  /** Verfügbarkeit (wird im Hero angezeigt) – leer lassen zum Ausblenden */
  availability: {
    de: 'Verfügbar ab Januar 2027 · bis zu 80 %',
    en: 'Available from January 2027 · up to 80 %',
  },

  /** Angaben für das Impressum (§ 5 DDG) */
  legal: {
    street: 'TODO Straße Hausnummer', // TODO: ladungsfähige Anschrift (kein Postfach)
    zip: 'TODO PLZ', // TODO
    city: 'TODO Ort', // TODO
    country: 'Deutschland',
    /** USt-IdNr. nach § 27a UStG – solange leer, wird „beantragt“ angezeigt */
    vatId: '', // TODO: z. B. 'DE123456789'
  },
} as const

export type Locale = 'de' | 'en'
