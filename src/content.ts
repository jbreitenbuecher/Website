import type { Locale } from './config'

export type Service = { icon: 'architecture' | 'data' | 'dev' | 'integration'; title: string; text: string; points: string[] }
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
  ui: { toggleTheme: string; toggleLang: string; backHome: string }
}

export const content: Record<Locale, Content> = {
  de: {
    nav: { about: 'Profil', services: 'Leistungen', skills: 'Kompetenzen', projects: 'Projekte', contact: 'Kontakt', menu: 'Menü' },
    hero: {
      eyebrow: 'SAP PLM · ERP · Produktdaten',
      title: 'Durchgängige SAP-Lösungen von der Konstruktion bis in die Produktion.',
      lead:
        'Ich bin Johann Breitenbücher, freiberuflicher Principal Consultant, Solution Architect und Entwickler. Ich verbinde Fachprozesse im Engineering mit sauberer SAP-Technik: von der Konzeption über die Architektur bis zur Umsetzung.',
      ctaPrimary: 'Projekt anfragen',
      ctaSecondary: 'Referenzprojekte',
    },
    stats: [
      { value: '10+', label: 'Jahre SAP-Beratung & Entwicklung' },
      { value: '5', label: 'Branchen von Automotive bis Medizintechnik' },
      { value: 'E2E', label: 'Konzeption, Architektur & Umsetzung aus einer Hand' },
    ],
    about: {
      title: 'Profil',
      paragraphs: [
        'Seit über zehn Jahren arbeite ich als SAP-Berater und Entwickler an Produktdaten- und Engineering-Prozessen im SAP-PLM-Umfeld. Mein Schwerpunkt liegt auf durchgängigen Lösungen von der Konstruktion bis in die Produktion.',
        'In meinen Projekten verantworte ich den gesamten Lösungslebenszyklus: fachliche und technische Konzeption, Customizing, Architektur, Implementierung und Weiterentwicklung. Zu meinen Kunden zählen führende Unternehmen aus dem Maschinen- und Anlagenbau, der Automobilindustrie, der Medizintechnik, der Chemie und der Elektroindustrie.',
        'Über mehrere Jahre hatte ich außerdem die Produktverantwortung für ein SAP-Standardprodukt zur rollenbasierten Pflege von Materialstammdaten, das bei mehreren Kunden produktiv im Einsatz ist.',
      ],
      facts: [
        { label: 'Rolle', value: 'Principal Consultant, Solution Architect & Developer' },
        { label: 'Branchen', value: 'Maschinen- und Anlagenbau, Automotive, Medizintechnik, Chemie, Elektrogeräte' },
        { label: 'Ausbildung', value: 'M. Sc. Wirtschaftsinformatik (DHBW CAS Heilbronn), B. Sc. Wirtschaftsinformatik (DHBW Mannheim)' },
        { label: 'Sprachen', value: 'Deutsch (Muttersprache), Englisch (sehr gut), Russisch (sehr gut)' },
      ],
    },
    services: {
      title: 'Leistungen',
      intro: 'Ganzheitliche Unterstützung: von der Prozessanalyse über die Lösungsarchitektur bis zur produktiven Umsetzung.',
      items: [
        {
          icon: 'architecture',
          title: 'PLM-Beratung & Lösungsarchitektur',
          text: 'Konzeption durchgängiger Engineering-Prozesse im SAP-Standard, zukunftssicher und nah am Clean Core.',
          points: ['Produktstrukturmanagement & Variantenkonfiguration (iPPE)', 'EBOM/MBOM-Trennung mit GSS', 'Änderungsmanagement & Workflows'],
        },
        {
          icon: 'data',
          title: 'Produkt- & Stammdatenmanagement',
          text: 'Saubere Stammdaten als Grundlage stabiler Prozesse, von der Governance bis zur automatisierten Pflege.',
          points: ['Materialstamm, DVS, Klassifizierung, Stücklisten', 'SAP MDG & Business Partner', 'Datenqualität, Harmonisierung & Massenänderungen'],
        },
        {
          icon: 'dev',
          title: 'SAP-Entwicklung',
          text: 'Wartbare, upgradesichere Implementierungen nach aktuellen SAP-Programmiermodellen.',
          points: ['ABAP OO, ABAP RAP, CDS Views', 'SAP Fiori / UI5 / Fiori Elements, OData', 'Erweiterungen: BAdIs, In-App & Side-by-Side'],
        },
        {
          icon: 'integration',
          title: 'Integration & S/4HANA-Transformation',
          text: 'Anbindung von CAD/PLM- und Drittsystemen sowie die sichere Überführung von Eigenentwicklungen nach S/4HANA.',
          points: ['SAP PDMI, ProNovia, CAD-/PLM-Anbindung (z. B. 3DEXPERIENCE, Windchill)', 'REST, SOAP, OData, SAP BTP', 'Custom-Code-Analyse & Migration'],
        },
      ],
    },
    skills: {
      title: 'Kompetenzen',
      intro: 'Fachliches Prozesswissen und technische Tiefe, beides aus einer Hand.',
      groups: [
        {
          title: 'Fachliche Schwerpunkte',
          items: ['Materialstamm', 'Dokumentenverwaltung (DVS)', 'Klassifizierung', 'Änderungsstammsätze (ECN)', 'Stücklisten', 'iPPE', 'GSS', 'EBOM/MBOM', 'Business Partner', 'SAP MDG', 'Projektsystem (PS)', 'SAP IPD', 'Advanced Process Management (APM)', 'Data Governance'],
        },
        {
          title: 'Entwicklung & Plattformen',
          items: ['ABAP / ABAP Objects', 'ABAP RAP', 'CDS Views & Extensions', 'OData V2/V4', 'SAP Gateway', 'SAP Fiori / UI5', 'Fiori Elements', 'Web Dynpro ABAP', 'SAP S/4HANA', 'SAP BTP', 'Adobe Forms', 'Clean Core'],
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
          role: 'Solution Architect & Lead Developer',
          challenge: 'Business Partner wurden manuell über mehrere Fachbereiche angelegt und gepflegt. Das kostete viel Abstimmung und Zeit und führte zu Qualitätsproblemen.',
          solution: 'Prozessgesteuerte, automatisierte BP-Anlage und -Änderung auf Basis von SAP-Standard-APIs, inklusive BP-Rollen und Organisationszuordnungen aus einem Workflow-System.',
          result: 'Deutlich weniger manuelle Pflege, kürzere Durchlaufzeiten und höhere Datenqualität.',
          tech: ['S/4HANA', 'BP-APIs (CVI, BUPA)', 'ABAP OO', 'OData'],
        },
        {
          period: '2025–2026',
          title: 'S/4HANA-Migration kundeneigener PLM-Lösungen',
          industry: 'Elektroindustrie USA',
          role: 'Solution Architect & Lead Developer',
          challenge: 'Zahlreiche kundeneigene PLM-Anwendungen und Schnittstellen mussten auf S/4HANA-Kompatibilität geprüft werden.',
          solution: 'Technische Analyse der Eigenentwicklungen, Identifikation der Anpassungsbedarfe und Umsetzung, mit Schwerpunkt auf SOAP-basierten Enterprise Services.',
          result: 'Kritische PLM-Prozesse sind für die Transformation vorbereitet, technische Risiken reduziert.',
          tech: ['S/4HANA', 'SAP PLM', 'Enterprise Services', 'SOAP', 'ATC'],
        },
        {
          period: '2023–2024',
          title: 'EBOM/MBOM-Synchronisation mit SAP GSS',
          industry: 'Maschinenbau DE',
          role: 'Solution Architect',
          challenge: 'Konstruktions- und Fertigungsstückliste sollten getrennt geführt werden und trotzdem synchron bleiben.',
          solution: 'Automatische EBOM-Erstellung, Generierung und Abgleich der SyncUnits in GSS mit Konfliktbehandlung, Synchronisation über APM-Prozesse und eigene UI5-Apps.',
          result: 'Beide Stücklisten bleiben ohne manuellen Abgleich konsistent, die Datenqualität ist gestiegen.',
          tech: ['SAP GSS', 'Stücklisten', 'APM', 'ABAP OO', 'UI5'],
        },
        {
          period: 'seit 2022',
          title: 'Engineering-Änderungsprozesse mit APM',
          industry: 'Automobilindustrie DE',
          role: 'Senior Consultant & Developer',
          challenge: 'Änderungsprozesse sollten aus einem externen PLM-System gestartet, über SAP-Daten (MDG, ECN, Formulare) gesteuert und extern überwacht werden.',
          solution: 'Integration von MDG-Change-Requests, ein Service zur Auswertung der Prozessdaten, Trigger aus dem PLM-System und die automatische Erzeugung von Adobe-Formularen.',
          result: 'Der Kundenprozess wird passgenau unterstützt, das Mandat läuft kontinuierlich seit 2022.',
          tech: ['APM', 'SAP MDG', 'Fiori Elements', 'OData', 'UI5'],
        },
        {
          period: '2024–2025',
          title: 'Integration 3DEXPERIENCE ↔ SAP PDMI',
          industry: 'Automobilindustrie UK',
          role: 'Senior Developer im Integrationsteam',
          challenge: 'Konstruktionsdaten aus 3DEXPERIENCE sollten ohne manuelle Nachpflege in SAP ankommen.',
          solution: 'Implementierung von Schnittstellenkomponenten nach SAP PDMI und Überführung von 3DX-Configuration-Rules in SAP-Beziehungswissen.',
          result: 'Engineering-Daten fließen automatisiert aus dem CAD-Umfeld in SAP.',
          tech: ['SAP PDMI', '3DEXPERIENCE', 'ABAP OO'],
        },
        {
          period: '2024',
          title: 'Fiori-Apps für die Lieferanten-Paketierung',
          industry: 'Anlagenbau DE',
          role: 'Solution Architect',
          challenge: 'Lieferanten benötigten Unterstützung im Paketierungsprozess.',
          solution: 'Konzeption und Entwicklung mehrerer Apps (Backend-Services, UI5-Frontends, ABAP RAP) mit Projektverantwortung.',
          result: 'Lieferanten arbeiten in eigenen, upgradesicheren Fiori-Apps.',
          tech: ['ABAP RAP', 'Fiori / UI5', 'OData'],
        },
        {
          period: '2024–2025',
          title: 'Bereinigung historischer Projektstrukturen in SAP PS',
          industry: 'Maschinenbau DE',
          role: 'Senior Developer',
          challenge: 'Über Jahre gewachsene Projektbestände machten Standardtransaktionen und Fiori-Apps kaum noch nutzbar.',
          solution: 'Reports zur automatisierten Identifikation und Kennzeichnung archivierungsfähiger Projekte, PSP-Elemente und Netzpläne.',
          result: 'Große Altbestände bereinigt, Datenvolumen reduziert, Performance spürbar verbessert.',
          tech: ['SAP PS', 'ABAP', 'Archivierung'],
        },
        {
          period: 'seit 2017',
          title: 'Stammdaten-Integration SAP → PIM-System',
          industry: 'Elektrogeräte DE',
          role: 'Projektverantwortlicher & Lead Developer',
          challenge: 'Material-, Dokument- und Klassifizierungsdaten sollten in ein externes PIM übertragen werden.',
          solution: 'Extraktion als XML, Übertragung per REST und automatische Erkennung von Änderungen in SAP.',
          result: 'Die Stammdaten stehen konsistent und mit allen Objektbeziehungen im PIM bereit.',
          tech: ['REST', 'XML', 'Materialstamm', 'DVS', 'ABAP OO'],
        },
        {
          period: '2020',
          title: 'Automatisierte Versorgung von SAP IPD',
          industry: 'Automobilindustrie DE',
          role: 'Solution Architect',
          challenge: 'Zeichnungen aus dem DVS wurden manuell heruntergeladen und per Mail an Zulieferer verteilt.',
          solution: 'Automatischer Up- und Download von Dokumentstrukturen in Collaborations von SAP IPD.',
          result: 'Gesteuerte Verteilung und gemeinsame Datenbasis mit Zulieferern.',
          tech: ['SAP BTP', 'SAP IPD', 'REST', 'OAuth 2.0'],
        },
      ],
    },
    contact: {
      title: 'Kontakt',
      intro: 'Sie planen ein SAP-PLM- oder Stammdatenprojekt oder brauchen Unterstützung bei Architektur und Entwicklung? Ich freue mich auf Ihre Nachricht.',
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
    footer: { imprint: 'Impressum', privacy: 'Datenschutz', rights: 'Alle Rechte vorbehalten.' },
    ui: { toggleTheme: 'Farbschema wechseln', toggleLang: 'Switch to English', backHome: 'Zur Startseite' },
  },

  en: {
    nav: { about: 'Profile', services: 'Services', skills: 'Expertise', projects: 'Projects', contact: 'Contact', menu: 'Menu' },
    hero: {
      eyebrow: 'SAP PLM · ERP · Product Data',
      title: 'End-to-end SAP solutions from engineering to production.',
      lead:
        'I am Johann Breitenbücher, a freelance principal consultant, solution architect and developer. I bring engineering business processes and clean SAP technology together, from concept and architecture to implementation.',
      ctaPrimary: 'Start a project',
      ctaSecondary: 'Reference projects',
    },
    stats: [
      { value: '10+', label: 'years of SAP consulting & development' },
      { value: '5', label: 'industries, from automotive to medical devices' },
      { value: 'E2E', label: 'concept, architecture & delivery from one source' },
    ],
    about: {
      title: 'Profile',
      paragraphs: [
        'For more than ten years I have worked as an SAP consultant and developer on product data and engineering processes in SAP PLM. My focus is on end-to-end solutions from design to manufacturing.',
        'I take responsibility for the full solution lifecycle: functional and technical design, customizing, architecture, implementation and further development. My clients include leading companies in machinery and plant engineering, automotive, medical technology, chemicals and electrical industries.',
        'For several years I was also product owner of an SAP standard product for role-based material master maintenance, which runs in production at several customers.',
      ],
      facts: [
        { label: 'Role', value: 'Principal Consultant, Solution Architect & Developer' },
        { label: 'Industries', value: 'Machinery & plant engineering, automotive, medical devices, chemicals, electrical appliances' },
        { label: 'Education', value: 'M.Sc. Business Informatics (DHBW CAS Heilbronn), B.Sc. Business Informatics (DHBW Mannheim)' },
        { label: 'Languages', value: 'German (native), English (fluent), Russian (fluent)' },
      ],
    },
    services: {
      title: 'Services',
      intro: 'Holistic support, from process analysis and solution architecture to productive implementation.',
      items: [
        {
          icon: 'architecture',
          title: 'PLM consulting & solution architecture',
          text: 'Designing end-to-end engineering processes in SAP standard, future-proof and close to clean core.',
          points: ['Product structure management & variant configuration (iPPE)', 'EBOM/MBOM separation with GSS', 'Change management & workflows'],
        },
        {
          icon: 'data',
          title: 'Product & master data management',
          text: 'Clean master data as the foundation of stable processes, from governance to automated maintenance.',
          points: ['Material master, DMS, classification, BOMs', 'SAP MDG & Business Partner', 'Data quality, harmonization & mass changes'],
        },
        {
          icon: 'dev',
          title: 'SAP development',
          text: 'Maintainable, upgrade-safe implementations based on current SAP programming models.',
          points: ['ABAP OO, ABAP RAP, CDS views', 'SAP Fiori / UI5 / Fiori Elements, OData', 'Extensions: BAdIs, in-app & side-by-side'],
        },
        {
          icon: 'integration',
          title: 'Integration & S/4HANA transformation',
          text: 'Connecting CAD/PLM and third-party systems, and moving custom code safely to S/4HANA.',
          points: ['SAP PDMI, ProNovia, CAD/PLM integration (e.g. 3DEXPERIENCE, Windchill)', 'REST, SOAP, OData, SAP BTP', 'Custom code analysis & migration'],
        },
      ],
    },
    skills: {
      title: 'Expertise',
      intro: 'Business process knowledge and technical depth, combined in one person.',
      groups: [
        {
          title: 'Functional focus',
          items: ['Material master', 'Document management (DMS)', 'Classification', 'Engineering change (ECN)', 'Bills of material', 'iPPE', 'GSS', 'EBOM/MBOM', 'Business Partner', 'SAP MDG', 'Project System (PS)', 'SAP IPD', 'Advanced Process Management (APM)', 'Data governance'],
        },
        {
          title: 'Development & platforms',
          items: ['ABAP / ABAP Objects', 'ABAP RAP', 'CDS views & extensions', 'OData V2/V4', 'SAP Gateway', 'SAP Fiori / UI5', 'Fiori Elements', 'Web Dynpro ABAP', 'SAP S/4HANA', 'SAP BTP', 'Adobe Forms', 'Clean core'],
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
          role: 'Solution Architect & Lead Developer',
          challenge: 'Business partners were created and maintained manually across several departments, which meant a lot of coordination, long lead times and quality issues.',
          solution: 'Process-driven, automated BP creation and changes based on SAP standard APIs, including BP roles and organizational assignments fed by a workflow system.',
          result: 'Much less manual maintenance, faster processing and higher data quality.',
          tech: ['S/4HANA', 'BP APIs (CVI, BUPA)', 'ABAP OO', 'OData'],
        },
        {
          period: '2025–2026',
          title: 'S/4HANA migration of custom PLM solutions',
          industry: 'Electronics industry USA',
          role: 'Solution Architect & Lead Developer',
          challenge: 'Many custom PLM applications and interfaces had to be assessed for S/4HANA compatibility.',
          solution: 'Technical analysis of custom developments, identification of required changes and their implementation, focusing on SOAP-based enterprise services.',
          result: 'Critical PLM processes are ready for the transformation, with reduced technical risk.',
          tech: ['S/4HANA', 'SAP PLM', 'Enterprise Services', 'SOAP', 'ATC'],
        },
        {
          period: '2023–2024',
          title: 'EBOM/MBOM synchronization with SAP GSS',
          industry: 'Mechanical engineering DE',
          role: 'Solution Architect',
          challenge: 'Engineering and manufacturing BOMs were to be kept separate yet synchronized.',
          solution: 'Automatic EBOM creation, generation and reconciliation of GSS SyncUnits with conflict handling, synchronization via APM processes and custom UI5 apps.',
          result: 'Both BOMs stay consistent without manual reconciliation, and data quality has improved.',
          tech: ['SAP GSS', 'BOM', 'APM', 'ABAP OO', 'UI5'],
        },
        {
          period: 'since 2022',
          title: 'Engineering change processes with APM',
          industry: 'Automotive DE',
          role: 'Senior Consultant & Developer',
          challenge: 'Change processes were to be triggered from an external PLM system, driven by SAP data (MDG, ECN, forms) and monitored externally.',
          solution: 'Integration of MDG change requests, a process data analytics service, triggers from the PLM system and automated generation of Adobe forms.',
          result: 'The process fits the customer’s needs precisely, and the engagement has been running since 2022.',
          tech: ['APM', 'SAP MDG', 'Fiori Elements', 'OData', 'UI5'],
        },
        {
          period: '2024–2025',
          title: 'Integration 3DEXPERIENCE ↔ SAP PDMI',
          industry: 'Automotive UK',
          role: 'Senior Developer, integration team',
          challenge: 'Design data from 3DEXPERIENCE had to arrive in SAP without manual rework.',
          solution: 'Implementation of interface components to SAP PDMI and conversion of 3DX configuration rules into SAP object dependencies.',
          result: 'Engineering data flows automatically from CAD into SAP.',
          tech: ['SAP PDMI', '3DEXPERIENCE', 'ABAP OO'],
        },
        {
          period: '2024',
          title: 'Fiori apps for supplier packaging',
          industry: 'Plant engineering DE',
          role: 'Solution Architect',
          challenge: 'Suppliers needed support in the packaging process.',
          solution: 'Design and development of several apps (backend services, UI5 front ends, ABAP RAP), with overall delivery responsibility.',
          result: 'Suppliers work in their own upgrade-safe Fiori apps.',
          tech: ['ABAP RAP', 'Fiori / UI5', 'OData'],
        },
        {
          period: '2024–2025',
          title: 'Clean-up of legacy project structures in SAP PS',
          industry: 'Mechanical engineering DE',
          role: 'Senior Developer',
          challenge: 'Project data that had grown over many years made standard transactions and Fiori apps nearly unusable.',
          solution: 'Reports that automatically identify and flag archivable projects, WBS elements and networks.',
          result: 'Large legacy volumes cleaned up, less data and noticeably better performance.',
          tech: ['SAP PS', 'ABAP', 'Archiving'],
        },
        {
          period: 'since 2017',
          title: 'Master data integration SAP → PIM system',
          industry: 'Electrical appliances DE',
          role: 'Project Lead & Lead Developer',
          challenge: 'Material, document and classification data had to be transferred to an external PIM.',
          solution: 'Extraction as XML, transfer via REST and automatic change detection in SAP.',
          result: 'Master data is available in the PIM consistently, with all object relationships intact.',
          tech: ['REST', 'XML', 'Material master', 'DMS', 'ABAP OO'],
        },
        {
          period: '2020',
          title: 'Automated provisioning of SAP IPD',
          industry: 'Automotive DE',
          role: 'Solution Architect',
          challenge: 'Drawings from DMS were downloaded manually and emailed to suppliers.',
          solution: 'Automatic upload and download of document structures to and from SAP IPD collaborations.',
          result: 'Controlled distribution and a shared data basis with suppliers.',
          tech: ['SAP BTP', 'SAP IPD', 'REST', 'OAuth 2.0'],
        },
      ],
    },
    contact: {
      title: 'Contact',
      intro: 'Planning an SAP PLM or master data project, or need help with architecture and development? I look forward to hearing from you.',
      email: 'Email',
      linkedin: 'LinkedIn',
      network: {
        title: 'Partner network',
        text: 'Larger initiatives or topics beyond my focus? I work with a network of experienced SAP and PLM consultants, for example in  logistics, SAP projectsystem (PS) or on the PLM/CAD system side. Together we can put together the right team for your project, or I can recommend the right people to talk to.',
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
    footer: { imprint: 'Legal notice', privacy: 'Privacy', rights: 'All rights reserved.' },
    ui: { toggleTheme: 'Toggle color scheme', toggleLang: 'Auf Deutsch umschalten', backHome: 'Back to home' },
  },
}
