# breitenbuecher-consulting.de

Website von Johann Breitenbücher, freiberuflicher SAP-Berater (SAP PLM, ERP, Produktdaten).

**Stack:** React + Vite + TypeScript + Tailwind CSS v4, statisch gehostet auf GitHub Pages.
Ohne Cookies und Tracking, Schriftarten lokal eingebunden (kein Google Fonts).

## Struktur

| Pfad | Inhalt |
|---|---|
| `src/config.ts` | **Alle persönlichen & rechtlichen Angaben** (Adresse, E-Mail, USt-IdNr., LinkedIn, Bookings, Formular-Key) |
| `src/content.ts` | Texte der Startseite (DE/EN): Profil, Leistungen, Kompetenzen, Projekte |
| `src/pages/Impressum.tsx` | Impressum (§ 5 DDG) |
| `src/pages/Datenschutz.tsx` | Datenschutzerklärung (DSGVO) |
| `public/CNAME` | Eigene Domain für GitHub Pages |
| `.github/workflows/deploy.yml` | Automatisches Deployment bei Push auf `master`/`main` |

## Lokal entwickeln

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # Produktionsbuild nach dist/
npm run todo     # listet noch offene Angaben in src/config.ts
```

## Vor dem Livegang ausfüllen (`src/config.ts`)

- [ ] Anschrift fürs Impressum (`legal.street`, `legal.zip`, `legal.city`). Ladungsfähig, kein Postfach
- [ ] Kontakt-E-Mail `email` (Postfach bei deinem Mail-Anbieter anlegen)
- [ ] USt-IdNr. `legal.vatId` (bis dahin steht dort „beantragt“)
- [ ] LinkedIn-URL `linkedin`
- [ ] Web3Forms Access Key `web3formsAccessKey`: auf https://web3forms.com mit der Kontakt-Mailadresse erzeugen, dort auch den Auftragsverarbeitungsvertrag (DPA) prüfen/abschließen
- [ ] Optional: Microsoft-Bookings-URL `bookingsUrl`. Der Kalender erscheint dann automatisch (Zwei-Klick-Einbettung), die Datenschutzerklärung ergänzt den Bookings-Abschnitt automatisch

## Go-live am 1. Januar 2027 („Coming soon“)

Bis **1.1.2027, 00:00 Uhr (MEZ)** zeigt die Startseite eine Übergangsseite mit Countdown, Kontaktformular und E-Mail.
Danach erscheint automatisch die vollständige Website, in offenen Tabs ohne Neuladen. Impressum und Datenschutz sind jederzeit erreichbar.

- Zeitpunkt: `LAUNCH_AT` in `src/lib/launch.ts`
- Vorschau der echten Seite lokal: `npm run dev` → http://localhost:5173/?preview
- Die Umschaltung passiert im Browser. Der Inhalt der vollständigen Seite steckt also schon vorher im JavaScript-Code (für Besucher nicht sichtbar, für Technikversierte aber auslesbar).
- Nach dem Go-live kann der Mechanismus bleiben, er greift dann nicht mehr.

## Veröffentlichen auf GitHub Pages mit eigener Domain

1. **Repository anlegen** auf GitHub (z. B. `breitenbuecher-consulting`) und pushen:
   ```bash
   git add . && git commit -m "Website"
   git push
   ```
2. **Pages aktivieren:** Repo → *Settings → Pages → Build and deployment → Source: „GitHub Actions“*.
   Der Workflow baut und veröffentlicht die Seite bei jedem Push auf `master` bzw. `main`.
3. **Domain verifizieren (empfohlen):** GitHub → *Profil-Settings → Pages → Add a domain*. Den angezeigten TXT-Record beim Domain-Anbieter eintragen.
4. **DNS beim Domain-Anbieter setzen:**

   | Typ | Name | Wert |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `<github-user>.github.io` |

   Bestehende A-/AAAA-Records für `@` (z. B. Parkseite des Anbieters) entfernen. **MX-Records für E-Mail nicht anfassen.**
5. **Custom domain** unter *Settings → Pages* auf `breitenbuecher-consulting.de` setzen (steht bereits in `public/CNAME`). Nach der DNS-Propagation **„Enforce HTTPS“** aktivieren.

## Rechtliche Hinweise

Impressum und Datenschutzerklärung sind auf diese Website zugeschnitten (GitHub Pages, Web3Forms, optional Microsoft Bookings, keine Cookies).
Wer neue Dienste einbindet (Analytics, externe Fonts, Videos, Karten …), muss die Datenschutzerklärung anpassen. Die Texte ersetzen keine Rechtsberatung.
