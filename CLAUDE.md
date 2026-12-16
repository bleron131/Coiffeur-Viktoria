# Kunden-Website

Dieses Projekt ist die Website für einen externen Kunden, nicht für BMWeb selbst.

## Bevor du etwas baust

Wenn noch kein Abschnitt „Kunde“ unten ausgefüllt ist, frag zuerst nach:
- Name des Kunden bzw. der Firma
- Was das Unternehmen macht und wer die Zielgruppe ist
- Welche Seiten die Website braucht (z. B. Start, Leistungen, Über uns, Kontakt)
- Vorhandenes Logo, Farben oder Schriften
- Sprache(n) der Website

Trag die Antworten dann unten unter „Kunde“ ein, damit spätere Chats sie kennen.

## Werkzeuge

- **UI/UX Pro Max** (Skill in `.claude/skills/ui-ux-pro-max`): für Design-Entscheidungen
  wie Farben, Schriften, Layout und Barrierefreiheit verwenden.
- **21st** (MCP-Server in `.mcp.json`): für fertige UI-Bausteine verwenden.
  Der API-Schlüssel wird von der Cloud-Umgebung **BMWeb** mitgeschickt,
  er gehört nie in dieses Repository.
- **find-skills** (Skill in `.claude/skills/find-skills`): **immer zuerst verwenden**, bevor
  du eine neue Aufgabe angehst (z. B. „wie mache ich X“, neue Funktion, neues Werkzeug,
  Deployment, Tests, SEO, Formulare). Prüfe damit, ob es einen passenden, gut bewerteten
  Skill gibt, und schlag ihn dem Nutzer vor, statt alles von Grund auf selbst zu bauen.

## E-Mail an Betriebe

Für Anfragen an Betriebe immer `vorlage-email.md` verwenden und nur wenig anpassen.
Nie anbieten, persönlich vorbeizukommen.
Mails an Betriebe nur senden, wenn der Nutzer es ausdrücklich sagt. Sonst nur Entwürfe in Outlook anlegen, der Nutzer sendet oft selbst.

## Kunde

- **Name:** Coiffeur Viktoria (local.ch-Eintrag «Fejzulahi Fitore»; nicht im Handelsregister). Bisher **keine eigene Website**.
- **Was:** Coiffeursalon für Damen und Herren: waschen, schneiden, färben, Strähnen, Pflege.
- **Zielgruppe:** Kundinnen und Kunden aus Frauenfeld, die schnell Öffnungszeiten, Telefon und einen Terminweg suchen.
- **Adresse und Kontakt:** Thundorferstrasse 7, 8500 Frauenfeld. Tel. 052 720 68 89, Handy und WhatsApp 076 596 85 67, coiffeur.viktoria@hotmail.com. Quelle: local.ch.
- **Öffnungszeiten:** Mo–Fr 08:00–18:30, Sa und So geschlossen (local.ch).
- **Seiten:** Einseiter (Hero, Salon, Leistungen mit Bögen, Bildband, Bilder-Slideshow, Öffnungszeiten mit Tagesbalken, Termin mit Leistungswahl, Anfahrt) + Impressum + Datenschutz. Code im Hauptordner (GitHub Pages: https://bleron131.github.io/coiffeur-viktoria/).
- **Design (V2, nach Video-Vorlage des Nutzers):** «hell, warm, elegant». Creme #f7f2ea, Papier #fffdf8, Sand #ebe0cd, Gold #9a7b50 (helles Titelwort), Espresso #2f2620, Mokka #6b5b4e. Schriften: Cormorant Garamond (Titel in Versalien), Pinyon Script (Schreibschrift «Coiffeur»), Karla (Text), lokal, OFL. Gerissene Papierkanten (img/riss.svg), Bogenbilder bei Salon und Leistungen, Bildband mit Parallaxe, Pillen-Knöpfe in Sand, Formular auf Sandfläche. Slideshow bleibt rechteckig. Logo: Schriftzug «Coiffeur / VIKTORIA».
- **Bilder:** Keine eigenen Fotos gefunden (local.ch, Instagram, Facebook, TikTok). Alle Bilder von Pexels, auf der Seite als «Stimmungsbilder» bezeichnet; Nachweis im Impressum.
- **Fehlt (bewusst nicht erfunden):** Preise, Leistungsliste, Fotos des Salons. Ersetzen, sobald der Betrieb sie liefert.
- **Sprache:** Deutsch (Schweiz), ss statt ß. Recht: Impressum nach UWG, Datenschutz nach revDSG.
- **Mail:** ohne Telefonnummer von Bleron (Betrieb ohne Website), Anrede «Guten Tag».
- **Bisherige Website:** https://coiffeur-viktoria.ch (WordPress, Startseite meldet «Seite nicht gefunden», kein Impressum, keine Datenschutzerklärung, Preise nur als PDF). Instagram @coiffeur.viktoria, TikTok @coiffeur.viktoria. Logo, Foto vor dem Salon und Preisliste (Okt. 2025) stammen von dort.
- **Status:** Demo-Entwurf fertig und getestet (16.12.2026). Mail vom Nutzer selbst gesendet am 16.12.2026. Vorschau ohne Rückmeldung am 23.12.2026 offline nehmen.
