import type { Locale } from './config'

export type Service = { icon: 'architecture' | 'data' | 'concept' | 'integration'; title: string; text: string; points: string[] }
export type Project = { period: string; title: string; industry: string; role: string; challenge: string; solution: string; result: string; tech: string[] }
export type SkillGroup = { title: string; items: string[] }

type Content = {
  nav: { about: string; services: string; skills: string; projects: string; contact: string; menu: string }
  hero: { eyebrow: string; title: string; lead: string; ctaPrimary: string; ctaSecondary: string }
  stats: { value: string; label: string }[]
  about: {
    title: string
    paragraphs: string[]
    facts: { label: string; value: string }[]
  }
  services: { title: string; intro: string; items: Service[] }
  skills: { title: string; intro: string; groups: SkillGroup[] }
  projects: {
    title: string
    intro: string
    labels: { role: string; challenge: string; solution: string; result: string; more: string; less: string; showAll: string; showLess: string }
    items: Project[]
  }
  contact: {
    title: string
    intro: string
    email: string
    linkedin: string
    network: { title: string; text: string }
    form: {
      name: string
      email: string
      company: string
      message: string
      privacy: string
      privacyLink: string
      submit: string
      sending: string
      success: string
      error: string
      notConfigured: string
    }
    bookings: { title: string; text: string; consent: string; button: string }
  }
  footer: { imprint: string; privacy: string; rights: string }
  ui: { toggleLang: string; backHome: string }
  comingSoon: {
    eyebrow: string
    title: string
    role: string
    lead: string
    launch: string
    units: { days: string; hours: string; minutes: string; seconds: string }
    contactTitle: string
    contactIntro: string
  }
}

export const content: Record<Locale, Content> = {
  de: {
    nav: { about: 'Profil', services: 'Leistungen', skills: 'Kompetenzen', projects: 'Projekte', contact: 'Kontakt', menu: 'Menü' },
    hero: {
      eyebrow: 'SAP PLM · ERP · Produktdaten',
      title: 'Durchgängige SAP-Lösungen von der Konstruktion bis in die Produktion.',
      lead:
        'Ich bin Johann Breitenbücher, freiberuflicher SAP-Berater und Lösungsarchitekt. Ich begleite Unternehmen end-to-end: von der Prozessanalyse über Konzeption und Lösungsarchitektur bis zum erfolgreichen Go-live. Fachlich fundiert und mit dem technischen Tiefgang, der Konzepte umsetzbar macht.',
      ctaPrimary: 'Projekt anfragen',
      ctaSecondary: 'Referenzprojekte',
    },
    stats: [
      { value: '10+', label: 'Jahre SAP-Beratung im PLM-Umfeld' },
      { value: '5', label: 'Branchen von Automotive bis Medizintechnik' },
      { value: 'E2E', label: 'Begleitung von der Analyse bis zum Go-live' },
    ],
    about: {
      title: 'Profil',
      paragraphs: [
        'Seit über zehn Jahren berate ich Unternehmen zu Produktdaten- und Engineering-Prozessen im SAP-PLM-Umfeld. Mein Schwerpunkt liegt auf durchgängigen Lösungen von der Konstruktion bis in die Produktion.',
        'Ich begleite Projekte über den gesamten Lebenszyklus: Anforderungsanalyse, fachliche und technische Konzeption, Lösungsarchitektur und Customizing bis hin zur Steuerung und Qualitätssicherung der Umsetzung. Weil ich die SAP-Technik im Detail verstehe, bleiben meine Konzepte realistisch und tragfähig. Zu meinen Kunden zählen führende Unternehmen aus dem Maschinen- und Anlagenbau, der Automobilindustrie, der Medizintechnik, der Chemie und der Elektroindustrie.',
        'Über mehrere Jahre hatte ich außerdem die Produktverantwortung für ein SAP-Standardprodukt zur rollenbasierten Pflege von Materialstammdaten, das bei mehreren Kunden produktiv im Einsatz ist.',
      ],
      facts: [
        { label: 'Rolle', value: 'SAP-Berater & Lösungsarchitekt (Principal Consultant)' },
        { label: 'Branchen', value: 'Maschinen- und Anlagenbau, Automotive, Medizintechnik, Chemie, Elektrogeräte' },
        { label: 'Ausbildung', value: 'M. Sc. Wirtschaftsinformatik (DHBW CAS Heilbronn), B. Sc. Wirtschaftsinformatik (DHBW Mannheim)' },
        { label: 'Sprachen', value: 'Deutsch (Muttersprache), Englisch (sehr gut), Russisch (sehr gut)' },
      ],
    },
    services: {
      title: 'Leistungen',
      intro: 'Beratung und Begleitung aus einer Hand: von der Prozessanalyse über die Lösungsarchitektur bis zum Go-live.',
      items: [
        {
          icon: 'architecture',
          title: 'PLM-Prozessberatung',
          text: 'Analyse und Konzeption durchgängiger Engineering-Prozesse im SAP-Standard, zukunftssicher und nah am Clean Core.',
          points: ['Produktstrukturmanagement & Variantenkonfiguration (iPPE)', 'EBOM/MBOM-Trennung mit GSS', 'Änderungsmanagement & Workflows'],
        },
        {
          icon: 'data',
          title: 'Produkt- & Stammdatenmanagement',
          text: 'Saubere Stammdaten als Grundlage stabiler Prozesse: Beratung von der Governance bis zur automatisierten Pflege.',
          points: ['Materialstamm, DVS, Klassifizierung, Stücklisten', 'SAP MDG & Business Partner', 'Datenqualität, Harmonisierung & Massenänderungen'],
        },
        {
          icon: 'concept',
          title: 'Lösungsarchitektur & technische Konzeption',
          text: 'Tragfähige Architekturentscheidungen und Konzepte, die sich sauber und upgradesicher umsetzen lassen.',
          points: ['Fit-Gap-Analysen & Lösungsdesign', 'Erweiterungs- & Clean-Core-Konzepte (In-App, Side-by-Side, SAP BTP)', 'Qualitätssicherung & Begleitung der Umsetzung'],
        },
        {
          icon: 'integration',
          title: 'Integration & S/4HANA-Transformation',
          text: 'Integrationskonzepte für CAD/PLM- und Drittsysteme sowie die sichere Überführung kundeneigener Lösungen nach S/4HANA.',
          points: ['SAP PDMI, ProNovia, CAD-/PLM-Anbindung (z. B. 3DEXPERIENCE, Windchill)', 'Schnittstellenkonzepte (REST, SOAP, OData, SAP BTP)', 'Custom-Code-Analyse & Transformationsplanung'],
        },
      ],
    },
    skills: {
      title: 'Kompetenzen',
      intro: 'Fachliches Prozesswissen und fundiertes technisches Verständnis, beides aus einer Hand.',
      groups: [
        {
          title: 'Fachliche Schwerpunkte',
          items: ['Materialstamm', 'Dokumentenverwaltung (DVS)', 'Klassifizierung', 'Änderungsstammsätze (ECN)', 'Stücklisten', 'iPPE', 'GSS', 'EBOM/MBOM', 'Business Partner', 'SAP MDG', 'Projektsystem (PS)', 'SAP IPD', 'Advanced Process Management (APM)', 'Data Governance'],
        },
        {
          title: 'Technologien & Plattformen',
          items: ['SAP S/4HANA', 'SAP BTP', 'Clean Core', 'Erweiterungskonzepte (In-App, Side-by-Side)', 'SAP Fiori / UI5', 'Fiori Elements', 'ABAP RAP', 'CDS Views', 'OData V2/V4', 'SAP Gateway'],
        },
        {
          title: 'Integration & Transformation',
          items: ['SAP PDMI', '3DEXPERIENCE-Integration (SAP-seitig)', 'ProNovia', 'STIBO STEP', 'REST', 'SOAP / Enterprise Services', 'XML', 'S/4HANA Custom Code Migration', 'Datenmigration', 'Schnittstellenarchitektur'],
        },
      ],
    },
    projects: {
      title: 'Ausgewählte Projekte',
      intro: 'Ein Auszug aus meiner Projekterfahrung. Kunden werden aus Gründen der Vertraulichkeit nur nach Branche und Land genannt.',
      labels: { role: 'Rolle', challenge: 'Ausgangslage', solution: 'Lösung', result: 'Ergebnis', more: 'Details', less: 'Weniger', showAll: 'Alle Projekte anzeigen', showLess: 'Weniger anzeigen' },
      items: [
        {
          period: '2025–2026',
          title: 'Automatisierung von Business-Partner-Prozessen',
          industry: 'Elektrotechnik DE',
          role: 'Solution Architect & technische Leitung',
          challenge: 'Business Partner wurden manuell über mehrere Fachbereiche angelegt und gepflegt. Das kostete viel Abstimmung und Zeit und führte zu Qualitätsproblemen.',
          solution: 'Konzeption einer prozessgesteuerten, automatisierten BP-Anlage und -Änderung auf Basis von SAP-Standard-APIs, inklusive BP-Rollen und Organisationszuordnungen aus einem Workflow-System, sowie Verantwortung für die Umsetzung.',
          result: 'Deutlich weniger manuelle Pflege, kürzere Durchlaufzeiten und höhere Datenqualität.',
          tech: ['S/4HANA', 'Business Partner', 'BP-APIs (CVI, BUPA)', 'OData'],
        },
        {
          period: '2025–2026',
          title: 'S/4HANA-Migration kundeneigener PLM-Lösungen',
          industry: 'Elektroindustrie USA',
          role: 'Solution Architect & technische Leitung',
          challenge: 'Zahlreiche kundeneigene PLM-Anwendungen und Schnittstellen mussten auf S/4HANA-Kompatibilität geprüft werden.',
          solution: 'Technische Analyse der kundeneigenen Lösungen, Bewertung der Anpassungsbedarfe und Steuerung der Umsetzung, mit Schwerpunkt auf SOAP-basierten Enterprise Services.',
          result: 'Kritische PLM-Prozesse sind für die Transformation vorbereitet, technische Risiken reduziert.',
          tech: ['S/4HANA', 'SAP PLM', 'Enterprise Services', 'SOAP', 'Custom Code Management'],
        },
        {
          period: '2023–2024',
          title: 'EBOM/MBOM-Synchronisation mit SAP GSS',
          industry: 'Maschinenbau DE',
          role: 'Solution Architect',
          challenge: 'Konstruktions- und Fertigungsstückliste sollten getrennt geführt werden und trotzdem synchron bleiben.',
          solution: 'Lösungskonzept für die automatische EBOM-Erstellung, den Abgleich der SyncUnits in GSS mit Konfliktbehandlung und die Synchronisation über APM-Prozesse, ergänzt um kundenspezifische Fiori-Apps.',
          result: 'Beide Stücklisten bleiben ohne manuellen Abgleich konsistent, die Datenqualität ist gestiegen.',
          tech: ['SAP GSS', 'Stücklisten', 'EBOM/MBOM', 'APM', 'Fiori'],
        },
        {
          period: 'seit 2022',
          title: 'Engineering-Änderungsprozesse mit APM',
          industry: 'Automobilindustrie DE',
          role: 'Senior Consultant',
          challenge: 'Änderungsprozesse sollten aus einem externen PLM-System gestartet, über SAP-Daten (MDG, ECN, Formulare) gesteuert und extern überwacht werden.',
          solution: 'Konzeption der Integration von MDG-Change-Requests, eines Services zur Auswertung der Prozessdaten, des Integrationspunkts zum PLM-System sowie automatisch erzeugter Prozessformulare.',
          result: 'Der Kundenprozess wird passgenau unterstützt, das Mandat läuft kontinuierlich seit 2022.',
          tech: ['APM', 'SAP MDG', 'Fiori Elements', 'OData', 'UI5'],
        },
        {
          period: '2024–2025',
          title: 'Integration 3DEXPERIENCE ↔ SAP PDMI',
          industry: 'Automobilindustrie UK',
          role: 'Senior Consultant im Integrationsteam',
          challenge: 'Konstruktionsdaten aus 3DEXPERIENCE sollten ohne manuelle Nachpflege in SAP ankommen.',
          solution: 'Mitarbeit an der Schnittstelle nach SAP PDMI und an der Überführung von 3DX-Configuration-Rules in SAP-Beziehungswissen.',
          result: 'Engineering-Daten fließen automatisiert aus dem CAD-Umfeld in SAP.',
          tech: ['SAP PDMI', '3DEXPERIENCE', 'Variantenkonfiguration'],
        },
        {
          period: '2024',
          title: 'Fiori-Apps für die Lieferanten-Paketierung',
          industry: 'Anlagenbau DE',
          role: 'Solution Architect',
          challenge: 'Lieferanten benötigten Unterstützung im Paketierungsprozess.',
          solution: 'Konzeption einer Lösung aus mehreren Fiori-Apps auf Basis des aktuellen SAP-Programmiermodells (ABAP RAP) und Projektverantwortung für die Umsetzung.',
          result: 'Lieferanten arbeiten in eigenen, upgradesicheren Fiori-Apps.',
          tech: ['ABAP RAP', 'Fiori / UI5', 'OData'],
        },
        {
          period: '2024–2025',
          title: 'Bereinigung historischer Projektstrukturen in SAP PS',
          industry: 'Maschinenbau DE',
          role: 'Senior Consultant',
          challenge: 'Über Jahre gewachsene Projektbestände machten Standardtransaktionen und Fiori-Apps kaum noch nutzbar.',
          solution: 'Konzept zur automatisierten Identifikation und Kennzeichnung archivierungsfähiger Projekte, PSP-Elemente und Netzpläne als Vorbereitung der SAP-Standardarchivierung.',
          result: 'Große Altbestände bereinigt, Datenvolumen reduziert, Performance spürbar verbessert.',
          tech: ['SAP PS', 'Archivierung', 'Datenbereinigung'],
        },
        {
          period: 'seit 2017',
          title: 'Stammdaten-Integration SAP → PIM-System',
          industry: 'Elektrogeräte DE',
          role: 'Projektverantwortlicher & Solution Architect',
          challenge: 'Material-, Dokument- und Klassifizierungsdaten sollten in ein externes PIM übertragen werden.',
          solution: 'Konzeption der Datenübertragung per XML und REST mit automatischer Erkennung von Änderungen in SAP.',
          result: 'Die Stammdaten stehen konsistent und mit allen Objektbeziehungen im PIM bereit.',
          tech: ['Materialstamm', 'DVS', 'Klassifizierung', 'REST', 'XML'],
        },
        {
          period: '2020',
          title: 'Automatisierte Versorgung von SAP IPD',
          industry: 'Automobilindustrie DE',
          role: 'Solution Architect',
          challenge: 'Zeichnungen aus dem DVS wurden manuell heruntergeladen und per Mail an Zulieferer verteilt.',
          solution: 'Konzept für den automatisierten Austausch von Dokumentstrukturen mit Collaborations in SAP IPD.',
          result: 'Gesteuerte Verteilung und gemeinsame Datenbasis mit Zulieferern.',
          tech: ['SAP BTP', 'SAP IPD', 'REST', 'OAuth 2.0'],
        },
      ],
    },
    contact: {
      title: 'Kontakt',
      intro: 'Sie planen ein SAP-PLM- oder Stammdatenprojekt oder suchen Unterstützung bei Konzeption und Lösungsarchitektur? Ich freue mich auf Ihre Nachricht.',
      email: 'E-Mail',
      linkedin: 'LinkedIn',
      network: {
        title: 'Partnernetzwerk',
        text: 'Größere Vorhaben oder Themen außerhalb meines Schwerpunkts? Ich arbeite mit einem Netzwerk erfahrener SAP- und PLM-Berater zusammen, etwa für Logistik, SAP Projektsystem (PS) oder die PLM-/CAD-Systemseite. Gemeinsam stellen wir ein passendes Team für Ihr Projekt zusammen, oder ich empfehle Ihnen die richtigen Ansprechpartner.',
      },
      form: {
        name: 'Name',
        email: 'E-Mail',
        company: 'Unternehmen (optional)',
        message: 'Ihre Nachricht',
        privacy: 'Ich habe die {link} gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage einverstanden.',
        privacyLink: 'Datenschutzerklärung',
        submit: 'Nachricht senden',
        sending: 'Wird gesendet …',
        success: 'Vielen Dank! Ihre Nachricht ist angekommen. Ich melde mich in Kürze.',
        error: 'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie mir direkt per E-Mail.',
        notConfigured: 'Das Kontaktformular ist noch nicht eingerichtet. Bitte schreiben Sie mir direkt per E-Mail.',
      },
      bookings: {
        title: 'Termin direkt buchen',
        text: 'Wählen Sie einen freien Termin für ein unverbindliches Erstgespräch.',
        consent: 'Zum Anzeigen des Kalenders wird Microsoft Bookings geladen. Dabei werden Daten (u. a. Ihre IP-Adresse) an Microsoft übertragen. Mehr dazu in der {link}.',
        button: 'Kalender laden',
      },
    },
    comingSoon: {
      eyebrow: 'SAP PLM · ERP · Produktdaten',
      title: 'Hier entsteht etwas Neues.',
      role: 'SAP-Berater & Lösungsarchitekt',
      lead: 'Ab dem 1. Januar 2027 finden Sie hier alles über meine Beratung rund um SAP PLM, Produkt- und Stammdaten und durchgängige Engineering-Prozesse, von der Analyse bis zum Go-live.',
      launch: 'Start am 1. Januar 2027',
      units: { days: 'Tage', hours: 'Stunden', minutes: 'Minuten', seconds: 'Sekunden' },
      contactTitle: 'Schon jetzt sprechen?',
      contactIntro: 'Sie planen ein Projekt ab 2027? Ich freue mich auf Ihre Nachricht.',
    },
    footer: { imprint: 'Impressum', privacy: 'Datenschutz', rights: 'Alle Rechte vorbehalten.' },
    ui: { toggleLang: 'Switch to English', backHome: 'Zur Startseite' },
  },

  en: {
    nav: { about: 'Profile', services: 'Services', skills: 'Expertise', projects: 'Projects', contact: 'Contact', menu: 'Menu' },
    hero: {
      eyebrow: 'SAP PLM · ERP · Product Data',
      title: 'End-to-end SAP solutions from engineering to production.',
      lead:
        'I am Johann Breitenbücher, a freelance SAP consultant and solution architect. I guide companies end to end, from process analysis through concept and solution architecture to a successful go-live. Grounded in the business processes, with the technical depth that makes concepts work in practice.',
      ctaPrimary: 'Start a project',
      ctaSecondary: 'Reference projects',
    },
    stats: [
      { value: '10+', label: 'years of SAP consulting in PLM' },
      { value: '5', label: 'industries, from automotive to medical devices' },
      { value: 'E2E', label: 'guidance from analysis to go-live' },
    ],
    about: {
      title: 'Profile',
      paragraphs: [
        'For more than ten years I have advised companies on product data and engineering processes in SAP PLM. My focus is on end-to-end solutions from design to manufacturing.',
        'I guide projects through their full lifecycle: requirements analysis, functional and technical design, solution architecture and customizing, through to steering and quality assurance of the implementation. Because I understand SAP technology in detail, my concepts stay realistic and robust. My clients include leading companies in machinery and plant engineering, automotive, medical technology, chemicals and electrical industries.',
        'For several years I was also product owner of an SAP standard product for role-based material master maintenance, which runs in production at several customers.',
      ],
      facts: [
        { label: 'Role', value: 'SAP Consultant & Solution Architect (Principal Consultant)' },
        { label: 'Industries', value: 'Machinery & plant engineering, automotive, medical devices, chemicals, electrical appliances' },
        { label: 'Education', value: 'M.Sc. Business Informatics (DHBW CAS Heilbronn), B.Sc. Business Informatics (DHBW Mannheim)' },
        { label: 'Languages', value: 'German (native), English (fluent), Russian (fluent)' },
      ],
    },
    services: {
      title: 'Services',
      intro: 'Consulting and guidance from one source, from process analysis and solution architecture to go-live.',
      items: [
        {
          icon: 'architecture',
          title: 'PLM process consulting',
          text: 'Analysing and designing end-to-end engineering processes in SAP standard, future-proof and close to clean core.',
          points: ['Product structure management & variant configuration (iPPE)', 'EBOM/MBOM separation with GSS', 'Change management & workflows'],
        },
        {
          icon: 'data',
          title: 'Product & master data management',
          text: 'Clean master data as the foundation of stable processes: advice from governance to automated maintenance.',
          points: ['Material master, DMS, classification, BOMs', 'SAP MDG & Business Partner', 'Data quality, harmonization & mass changes'],
        },
        {
          icon: 'concept',
          title: 'Solution architecture & technical design',
          text: 'Sound architecture decisions and concepts that can be implemented cleanly and upgrade-safe.',
          points: ['Fit-gap analyses & solution design', 'Extension & clean core concepts (in-app, side-by-side, SAP BTP)', 'Quality assurance & implementation guidance'],
        },
        {
          icon: 'integration',
          title: 'Integration & S/4HANA transformation',
          text: 'Integration concepts for CAD/PLM and third-party systems, and moving custom solutions safely to S/4HANA.',
          points: ['SAP PDMI, ProNovia, CAD/PLM integration (e.g. 3DEXPERIENCE, Windchill)', 'Interface concepts (REST, SOAP, OData, SAP BTP)', 'Custom code analysis & transformation planning'],
        },
      ],
    },
    skills: {
      title: 'Expertise',
      intro: 'Business process knowledge and a solid technical understanding, combined in one person.',
      groups: [
        {
          title: 'Functional focus',
          items: ['Material master', 'Document management (DMS)', 'Classification', 'Engineering change (ECN)', 'Bills of material', 'iPPE', 'GSS', 'EBOM/MBOM', 'Business Partner', 'SAP MDG', 'Project System (PS)', 'SAP IPD', 'Advanced Process Management (APM)', 'Data governance'],
        },
        {
          title: 'Technologies & platforms',
          items: ['SAP S/4HANA', 'SAP BTP', 'Clean core', 'Extension concepts (in-app, side-by-side)', 'SAP Fiori / UI5', 'Fiori Elements', 'ABAP RAP', 'CDS views', 'OData V2/V4', 'SAP Gateway'],
        },
        {
          title: 'Integration & transformation',
          items: ['SAP PDMI', '3DEXPERIENCE integration (SAP side)', 'ProNovia', 'STIBO STEP', 'REST', 'SOAP / Enterprise Services', 'XML', 'S/4HANA custom code migration', 'Data migration', 'Interface architecture'],
        },
      ],
    },
    projects: {
      title: 'Selected projects',
      intro: 'An excerpt from my project experience. For confidentiality, clients are named by industry and country only.',
      labels: { role: 'Role', challenge: 'Challenge', solution: 'Solution', result: 'Result', more: 'Details', less: 'Less', showAll: 'Show all projects', showLess: 'Show less' },
      items: [
        {
          period: '2025–2026',
          title: 'Automating Business Partner processes',
          industry: 'Electrical engineering DE',
          role: 'Solution Architect & Technical Lead',
          challenge: 'Business partners were created and maintained manually across several departments, which meant a lot of coordination, long lead times and quality issues.',
          solution: 'Design of process-driven, automated BP creation and changes based on SAP standard APIs, including BP roles and organizational assignments fed by a workflow system, with responsibility for the implementation.',
          result: 'Much less manual maintenance, faster processing and higher data quality.',
          tech: ['S/4HANA', 'Business Partner', 'BP APIs (CVI, BUPA)', 'OData'],
        },
        {
          period: '2025–2026',
          title: 'S/4HANA migration of custom PLM solutions',
          industry: 'Electronics industry USA',
          role: 'Solution Architect & Technical Lead',
          challenge: 'Many custom PLM applications and interfaces had to be assessed for S/4HANA compatibility.',
          solution: 'Technical analysis of custom solutions, assessment of required changes and steering of their implementation, focusing on SOAP-based enterprise services.',
          result: 'Critical PLM processes are ready for the transformation, with reduced technical risk.',
          tech: ['S/4HANA', 'SAP PLM', 'Enterprise Services', 'SOAP', 'Custom Code Management'],
        },
        {
          period: '2023–2024',
          title: 'EBOM/MBOM synchronization with SAP GSS',
          industry: 'Mechanical engineering DE',
          role: 'Solution Architect',
          challenge: 'Engineering and manufacturing BOMs were to be kept separate yet synchronized.',
          solution: 'Solution design for automatic EBOM creation, reconciliation of GSS SyncUnits with conflict handling and synchronization via APM processes, complemented by custom Fiori apps.',
          result: 'Both BOMs stay consistent without manual reconciliation, and data quality has improved.',
          tech: ['SAP GSS', 'BOM', 'EBOM/MBOM', 'APM', 'Fiori'],
        },
        {
          period: 'since 2022',
          title: 'Engineering change processes with APM',
          industry: 'Automotive DE',
          role: 'Senior Consultant',
          challenge: 'Change processes were to be triggered from an external PLM system, driven by SAP data (MDG, ECN, forms) and monitored externally.',
          solution: 'Design of the integration of MDG change requests, a process data analytics service, the integration point to the PLM system and automatically generated process forms.',
          result: 'The process fits the customer’s needs precisely, and the engagement has been running since 2022.',
          tech: ['APM', 'SAP MDG', 'Fiori Elements', 'OData', 'UI5'],
        },
        {
          period: '2024–2025',
          title: 'Integration 3DEXPERIENCE ↔ SAP PDMI',
          industry: 'Automotive UK',
          role: 'Senior Consultant, integration team',
          challenge: 'Design data from 3DEXPERIENCE had to arrive in SAP without manual rework.',
          solution: 'Contribution to the SAP PDMI interface and to converting 3DX configuration rules into SAP object dependencies.',
          result: 'Engineering data flows automatically from CAD into SAP.',
          tech: ['SAP PDMI', '3DEXPERIENCE', 'Variant configuration'],
        },
        {
          period: '2024',
          title: 'Fiori apps for supplier packaging',
          industry: 'Plant engineering DE',
          role: 'Solution Architect',
          challenge: 'Suppliers needed support in the packaging process.',
          solution: 'Design of a solution made up of several Fiori apps based on the current SAP programming model (ABAP RAP), with overall delivery responsibility.',
          result: 'Suppliers work in their own upgrade-safe Fiori apps.',
          tech: ['ABAP RAP', 'Fiori / UI5', 'OData'],
        },
        {
          period: '2024–2025',
          title: 'Clean-up of legacy project structures in SAP PS',
          industry: 'Mechanical engineering DE',
          role: 'Senior Consultant',
          challenge: 'Project data that had grown over many years made standard transactions and Fiori apps nearly unusable.',
          solution: 'Concept for automatically identifying and flagging archivable projects, WBS elements and networks in preparation for SAP standard archiving.',
          result: 'Large legacy volumes cleaned up, less data and noticeably better performance.',
          tech: ['SAP PS', 'Archiving', 'Data clean-up'],
        },
        {
          period: 'since 2017',
          title: 'Master data integration SAP → PIM system',
          industry: 'Electrical appliances DE',
          role: 'Project Lead & Solution Architect',
          challenge: 'Material, document and classification data had to be transferred to an external PIM.',
          solution: 'Design of the data transfer via XML and REST with automatic change detection in SAP.',
          result: 'Master data is available in the PIM consistently, with all object relationships intact.',
          tech: ['Material master', 'DMS', 'Classification', 'REST', 'XML'],
        },
        {
          period: '2020',
          title: 'Automated provisioning of SAP IPD',
          industry: 'Automotive DE',
          role: 'Solution Architect',
          challenge: 'Drawings from DMS were downloaded manually and emailed to suppliers.',
          solution: 'Concept for the automated exchange of document structures with SAP IPD collaborations.',
          result: 'Controlled distribution and a shared data basis with suppliers.',
          tech: ['SAP BTP', 'SAP IPD', 'REST', 'OAuth 2.0'],
        },
      ],
    },
    contact: {
      title: 'Contact',
      intro: 'Planning an SAP PLM or master data project, or looking for support with concept and solution architecture? I look forward to hearing from you.',
      email: 'Email',
      linkedin: 'LinkedIn',
      network: {
        title: 'Partner network',
        text: 'Larger initiatives or topics beyond my focus? I work with a network of experienced SAP and PLM consultants, for example in logistics, SAP Project System (PS) or on the PLM/CAD system side. Together we can put together the right team for your project, or I can recommend the right people to talk to.',
      },
      form: {
        name: 'Name',
        email: 'Email',
        company: 'Company (optional)',
        message: 'Your message',
        privacy: 'I have read the {link} and agree that my details are processed to handle my request.',
        privacyLink: 'privacy policy',
        submit: 'Send message',
        sending: 'Sending …',
        success: 'Thank you! Your message has arrived and I will get back to you shortly.',
        error: 'Your message could not be sent. Please try again or email me directly.',
        notConfigured: 'The contact form is not set up yet. Please email me directly.',
      },
      bookings: {
        title: 'Book a meeting',
        text: 'Pick a free slot for a no-obligation initial call.',
        consent: 'Showing the calendar loads Microsoft Bookings, which transfers data (including your IP address) to Microsoft. See the {link} for details.',
        button: 'Load calendar',
      },
    },
    comingSoon: {
      eyebrow: 'SAP PLM · ERP · Product Data',
      title: 'Something new is coming.',
      role: 'SAP Consultant & Solution Architect',
      lead: 'From 1 January 2027 you will find everything about my consulting on SAP PLM, product and master data and end-to-end engineering processes here, from analysis to go-live.',
      launch: 'Launching 1 January 2027',
      units: { days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds' },
      contactTitle: 'Want to talk already?',
      contactIntro: 'Planning a project for 2027? I look forward to hearing from you.',
    },
    footer: { imprint: 'Legal notice', privacy: 'Privacy', rights: 'All rights reserved.' },
    ui: { toggleLang: 'Auf Deutsch umschalten', backHome: 'Back to home' },
  },
}
