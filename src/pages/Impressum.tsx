import { site, type Locale } from '@/config'

const BASE = import.meta.env.BASE_URL

function Address() {
  const { legal } = site
  return (
    <p>
      {site.name}
      <br />
      {site.brand}
      <br />
      {legal.street}
      <br />
      {legal.zip} {legal.city}
      <br />
      {legal.country}
    </p>
  )
}

export function Impressum({ locale }: { locale: Locale }) {
  const vat = site.legal.vatId
  if (locale === 'en') {
    return (
      <article className="legal surface-cream px-5 py-16 md:py-24"><div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Legal notice</h1>
        <p className="mt-3 text-sm">Information pursuant to Section 5 of the German Digital Services Act (DDG). The German version is legally binding.</p>

        <h2>Service provider</h2>
        <Address />

        <h2>Contact</h2>
        <p>
          Email: <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          Contact form: <a href={`${BASE}#contact`}>{site.domain}/#contact</a>
        </p>

        <h2>VAT identification number</h2>
        <p>VAT ID pursuant to Section 27a of the German VAT Act (UStG): {vat || 'applied for'}</p>

        <h2>Consumer dispute resolution</h2>
        <p>I am neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.</p>
      </div></article>
    )
  }

  return (
    <article className="legal surface-cream px-5 py-16 md:py-24"><div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Impressum</h1>

      <h2>Angaben gemäß § 5 DDG</h2>
      <Address />

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
        <br />
        Kontaktformular: <a href={`${BASE}#contact`}>{site.domain}/#contact</a>
      </p>

      <h2>Umsatzsteuer-ID</h2>
      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: {vat || 'beantragt'}</p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
    </div></article>
  )
}
