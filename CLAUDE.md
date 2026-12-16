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

## Kunde

_(noch nicht ausgefüllt)_

## Neues Kunden-Repo erstellen (gilt nur in der Vorlage `kunden-website-vorlage`)

Claude kann hier keine Repos anlegen (GitHub antwortet mit 403). Ablauf:
1. Nach dem Repo-Namen fragen, falls er fehlt (z. B. `schnitzelwirt-wien`).
2. Den Nutzer bitten, das Repo selbst anzulegen: https://github.com/bleron131/kunden-website-vorlage/generate
   → Name eintragen → **Public** → „Create repository“. Falls die Claude-App nur ausgewählte Repos sieht:
   https://github.com/settings/installations → Claude → Repository access → neues Repo hinzufügen.
3. Danach das Repo mit `add_repo` anhängen, klonen, Website hineinlegen, „Kunde“ in dessen CLAUDE.md ausfüllen, pushen.

In einem Kunden-Repo (Kopie dieser Vorlage) diesen Abschnitt ignorieren bzw. löschen.
