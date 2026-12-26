import { site, type Locale } from '@/config'

/**
 * Datenschutzerklärung (DE verbindlich, EN als Übersetzung).
 * Stand bei Änderungen (neue Dienste, Tracking, Fonts von Drittservern …) unbedingt anpassen!
 */
const UPDATED = { de: 'November 2026', en: 'November 2026' }

function Controller() {
  const { legal } = site
  return (
    <p>
      {site.name} · {site.brand}
      <br />
      {legal.street}, {legal.zip} {legal.city}, {legal.country}
      <br />
      E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
    </p>
  )
}

export function Datenschutz({ locale }: { locale: Locale }) {
  return locale === 'en' ? <PrivacyEn /> : <DatenschutzDe />
}

function DatenschutzDe() {
  return (
    <article className="legal surface-cream px-5 py-16 md:py-24"><div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Datenschutzerklärung</h1>
      <p className="mt-3 text-sm">Stand: {UPDATED.de}</p>

      <h2>1. Verantwortlicher</h2>
      <p>Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:</p>
      <Controller />

      <h2>2. Überblick</h2>
      <p>
        Der Schutz Ihrer personenbezogenen Daten ist mir wichtig. Diese Website verwendet <strong>keine Cookies, kein Tracking und keine
        Analyse-Tools</strong>. Schriftarten werden lokal von diesem Server geladen, es findet keine Verbindung zu Google Fonts o. ä. statt.
        Personenbezogene Daten werden nur verarbeitet, soweit dies für den Betrieb der Website, die Beantwortung Ihrer Anfragen oder auf
        Grundlage Ihrer Einwilligung erforderlich ist.
      </p>

      <h2>3. Hosting über GitHub Pages</h2>
      <p>
        Diese Website wird bei GitHub Pages gehostet, einem Dienst der GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA
        („GitHub“). Beim Aufruf der Website verarbeitet GitHub automatisch Informationen in sogenannten Server-Logfiles, die Ihr Browser
        übermittelt, insbesondere:
      </p>
      <ul>
        <li>IP-Adresse</li>
        <li>Datum und Uhrzeit des Zugriffs</li>
        <li>aufgerufene Seite bzw. Datei</li>
        <li>Browsertyp und -version, Betriebssystem</li>
        <li>Referrer-URL (zuvor besuchte Seite)</li>
      </ul>
      <p>
        Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse liegt in der sicheren, stabilen und
        effizienten Bereitstellung der Website. Dabei können Daten in die USA übermittelt werden. GitHub ist unter dem EU-US Data Privacy
        Framework zertifiziert; für die USA besteht damit ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO). Weitere Informationen:{' '}
        <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">
          Datenschutzerklärung von GitHub
        </a>.
      </p>

      <h2>4. Kontakt per E-Mail</h2>
      <p>
        Wenn Sie mir eine E-Mail schreiben, verarbeite ich Ihre E-Mail-Adresse, Ihren Namen und die Inhalte Ihrer Nachricht, um Ihre Anfrage zu
        beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit einem Vertrag oder vorvertraglichen Maßnahmen
        zusammenhängt, im Übrigen Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen).
      </p>

      <h2>5. Kontaktformular (Web3Forms)</h2>
      <p>
        Für das Kontaktformular nutze ich den Dienst Web3Forms (betrieben von Web3Creative,{' '}
        <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer">web3forms.com</a>). Wenn Sie das Formular absenden, werden die
        von Ihnen eingegebenen Daten (Name, E-Mail-Adresse, ggf. Unternehmen, Nachricht) sowie technisch bedingt Ihre IP-Adresse an Web3Forms
        übermittelt und von dort per E-Mail an mich weitergeleitet.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Anbahnung eines Vertrags) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der
        Bearbeitung von Anfragen). Mit Web3Forms besteht ein Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO). Da der Anbieter seinen Sitz
        außerhalb der EU haben bzw. Server außerhalb der EU nutzen kann, erfolgt eine Übermittlung in Drittländer auf Grundlage der
        EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO). Weitere Informationen:{' '}
        <a href="https://web3forms.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Web3Forms</a>.
      </p>

      {site.bookingsUrl && (
        <>
          <h2 id="bookings">6. Terminbuchung über Microsoft Bookings</h2>
          <p>
            Zur Online-Terminvereinbarung binde ich Microsoft Bookings ein, einen Dienst der Microsoft Ireland Operations Limited, One Microsoft
            Place, South County Business Park, Leopardstown, Dublin 18, D18 P521, Irland („Microsoft“). Der Buchungskalender wird erst geladen,
            wenn Sie aktiv auf „Kalender laden“ klicken (Zwei-Klick-Lösung). Erst dann wird eine Verbindung zu Servern von Microsoft hergestellt;
            dabei werden u. a. Ihre IP-Adresse und Browserinformationen übertragen, und Microsoft kann Cookies oder vergleichbare Technologien
            einsetzen.
          </p>
          <p>
            Das Laden des Kalenders erfolgt auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG), die Sie jederzeit
            mit Wirkung für die Zukunft widerrufen können, z. B. durch Neuladen der Seite. Die Daten, die Sie bei der Buchung angeben (z. B. Name,
            E-Mail-Adresse, Terminwunsch), verarbeite ich zur Durchführung des Termins auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO. Eine
            Übermittlung in die USA ist möglich; Microsoft ist unter dem EU-US Data Privacy Framework zertifiziert (Art. 45 DSGVO). Weitere
            Informationen:{' '}
            <a href="https://privacy.microsoft.com/de-de/privacystatement" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Microsoft</a>.
          </p>
        </>
      )}

      <h2>{site.bookingsUrl ? '7' : '6'}. Lokale Speicherung von Einstellungen</h2>
      <p>
        Wenn Sie Sprache oder Farbschema (hell/dunkel) umschalten, wird Ihre Auswahl im lokalen Speicher Ihres Browsers (localStorage)
        abgelegt. Diese Information verlässt Ihr Gerät nicht und wird nicht an mich übertragen. Die Speicherung ist für die von Ihnen
        gewünschte Funktion unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Sie können die Daten jederzeit über die Einstellungen Ihres
        Browsers löschen.
      </p>

      <h2>{site.bookingsUrl ? '8' : '7'}. Speicherdauer</h2>
      <p>
        Ich speichere personenbezogene Daten nur so lange, wie es für den jeweiligen Zweck erforderlich ist. Anfragen lösche ich, sobald sie
        abschließend bearbeitet sind und keine gesetzlichen Aufbewahrungspflichten (z. B. handels- und steuerrechtlich, bis zu 6 bzw. 10 Jahre)
        entgegenstehen.
      </p>

      <h2>{site.bookingsUrl ? '9' : '8'}. Ihre Rechte</h2>
      <p>Sie haben im Rahmen der gesetzlichen Bestimmungen jederzeit das Recht auf:</p>
      <ul>
        <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
        <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
        <li>Löschung (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
      </ul>
      <p>
        <strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Soweit ich Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeite, können Sie
        aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit Widerspruch gegen die Verarbeitung einlegen.
      </p>
      <p>
        Zur Ausübung Ihrer Rechte genügt eine formlose Nachricht an <a href={`mailto:${site.email}`}>{site.email}</a>. Außerdem haben Sie das
        Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO), insbesondere in dem Bundesland Ihres Wohnsitzes oder
        meines Geschäftssitzes.
      </p>

      <h2>{site.bookingsUrl ? '10' : '9'}. SSL-/TLS-Verschlüsselung</h2>
      <p>
        Diese Website nutzt aus Sicherheitsgründen eine SSL-/TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie an „https://“ in
        der Adresszeile Ihres Browsers.
      </p>
    </div></article>
  )
}

function PrivacyEn() {
  return (
    <article className="legal surface-cream px-5 py-16 md:py-24"><div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Privacy policy</h1>
      <p className="mt-3 text-sm">Last updated: {UPDATED.en}. This is a translation; the German version is legally binding.</p>

      <h2>1. Controller</h2>
      <p>The controller responsible for data processing on this website within the meaning of the GDPR is:</p>
      <Controller />

      <h2>2. Overview</h2>
      <p>
        This website uses <strong>no cookies, no tracking and no analytics tools</strong>. Fonts are served locally from this server; no
        connection to Google Fonts or similar services is made. Personal data is only processed where necessary to operate the website, to
        answer your enquiries, or based on your consent.
      </p>

      <h2>3. Hosting on GitHub Pages</h2>
      <p>
        This website is hosted on GitHub Pages, a service of GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. When you
        visit the site, GitHub automatically processes server log data sent by your browser, in particular your IP address, date and time of
        access, the requested page, browser type and version, operating system and referrer URL. The legal basis is Art. 6(1)(f) GDPR
        (legitimate interest in providing the website securely and reliably). Data may be transferred to the USA; GitHub is certified under
        the EU-US Data Privacy Framework (Art. 45 GDPR). See the{' '}
        <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">
          GitHub privacy statement
        </a>.
      </p>

      <h2>4. Contact by email</h2>
      <p>
        If you email me, I process your email address, name and message to answer your enquiry, based on Art. 6(1)(b) GDPR where your
        enquiry relates to a contract or pre-contractual measures, and otherwise Art. 6(1)(f) GDPR.
      </p>

      <h2>5. Contact form (Web3Forms)</h2>
      <p>
        The contact form uses Web3Forms (operated by Web3Creative,{' '}
        <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer">web3forms.com</a>). When you submit the form, the data you
        enter (name, email, company if provided, message) and, for technical reasons, your IP address are transmitted to Web3Forms and
        forwarded to me by email. The legal basis is Art. 6(1)(b) or (f) GDPR. A data processing agreement (Art. 28 GDPR) is in place;
        transfers to third countries are based on the EU Standard Contractual Clauses (Art. 46(2)(c) GDPR). See the{' '}
        <a href="https://web3forms.com/privacy" target="_blank" rel="noopener noreferrer">Web3Forms privacy policy</a>.
      </p>

      {site.bookingsUrl && (
        <>
          <h2 id="bookings">6. Appointment booking via Microsoft Bookings</h2>
          <p>
            For online appointments I embed Microsoft Bookings, a service of Microsoft Ireland Operations Limited, One Microsoft Place, South
            County Business Park, Leopardstown, Dublin 18, D18 P521, Ireland. The calendar is only loaded after you actively click “Load
            calendar”. Only then is a connection to Microsoft servers established, transmitting e.g. your IP address and browser information;
            Microsoft may use cookies or similar technologies. Loading is based on your consent (Art. 6(1)(a) GDPR, Section 25(1) TDDDG), which
            you can withdraw at any time, e.g. by reloading the page. Data you enter when booking is processed under Art. 6(1)(b) GDPR. Transfers
            to the USA are possible; Microsoft is certified under the EU-US Data Privacy Framework. See the{' '}
            <a href="https://privacy.microsoft.com/en-us/privacystatement" target="_blank" rel="noopener noreferrer">Microsoft privacy statement</a>.
          </p>
        </>
      )}

      <h2>{site.bookingsUrl ? '7' : '6'}. Local storage of preferences</h2>
      <p>
        If you switch language or color scheme, your choice is stored in your browser’s localStorage. It never leaves your device and is
        strictly necessary for the function you requested (Section 25(2) no. 2 TDDDG).
      </p>

      <h2>{site.bookingsUrl ? '8' : '7'}. Retention</h2>
      <p>
        I store personal data only as long as necessary for the respective purpose. Enquiries are deleted once fully handled, unless statutory
        retention obligations (up to 6 or 10 years under German commercial and tax law) apply.
      </p>

      <h2>{site.bookingsUrl ? '9' : '8'}. Your rights</h2>
      <p>
        You have the right of access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data
        portability (Art. 20), withdrawal of consent (Art. 7(3)) and the right to object to processing based on Art. 6(1)(f) GDPR (Art. 21).
        To exercise your rights, simply email <a href={`mailto:${site.email}`}>{site.email}</a>. You also have the right to lodge a complaint
        with a data protection supervisory authority (Art. 77 GDPR).
      </p>

      <h2>{site.bookingsUrl ? '10' : '9'}. SSL/TLS encryption</h2>
      <p>This website uses SSL/TLS encryption, recognisable by “https://” in your browser’s address bar.</p>
    </div></article>
  )
}
