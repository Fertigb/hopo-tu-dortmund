# HoPo-Website: Regeln für Änderungen

Statische Seite mit Eleventy 3 (`src/` → `_site/`), per GitHub Actions gebaut und auf den Branch `gh-pages` gelegt, den GitHub Pages anzeigt. `gh-pages` nie von Hand ändern. Sprache der Inhalte: Deutsch, du-Form, einfache Sätze. Ton beratend und informierend: nie „wir“, „uns“ oder „unser“ (also nicht „haben wir gelesen“, sondern „steht in …“ oder „ist hier noch nicht ausgewertet“). Keine Bedienhinweise wie Strg+F; Suchwörter einfach nennen.

## Seitentypen und Gliederung (aus dem Inhaltskonzept)

Jede Inhaltsseite ist eine `.html`-Datei mit Frontmatter im passenden Ordner. Ordner-Defaults (Layout, Tag, Typ, Farbe, Stand) stehen in `src/<ordner>/<ordner>.json`.

- **Gremium** (`src/gremien/`): Abschnitte als `<h2>` mit genau diesen Titeln:
  1. Kompakt · 2. Legitimation & Rechtsgrundlagen · 3. Zusammensetzung & Wahlmodus · 4. Aufgaben & Beschlusskompetenzen · 5. Studentische Einflussnahme & Hebel · 6. Verfahrens- & Genehmigungswege
- **Ordnung** (`src/ordnungen/`): 1. Worum geht es? · 2. Rang und wer sie erlässt · 3. Die wichtigsten Regeln · 4. Wie sie geändert wird · 5. Welche Gremien sie anwenden · 6. Aktuelle Fassung. Wie Gremien im Layout `layouts/breit.njk` (Erklärung links, PDF rechts) mit `doc: <id>`, `doku_start: <id>`, `raster: <Name im Ordnungsraster>`; Abschnitt 6 bindet die Gliederung ein: `{% set glDoc = "<id>" %}{% set glOffen = false %}{% include "gliederung.njk" %}` (Daten: `src/_data/gliederung.json`, automatisch aus den PDFs gezogen).
- **FAQ** (`src/faq/`): Die Situation · Was gilt · Was du tun kannst · Wer hilft · Passiert das öfter? (Link zum Playbook). Layout breit (Ordner-Default) mit `doku_start: <id>` des meistzitierten Dokuments, sonst öffnen `data-doc`-Links nichts.
- **Playbook** (`src/playbooks/`): Wo entschieden wird (Raster mit Weg + Route) · Welche Regel im Weg steht · Mehrheiten · Schritte im Semester
- **Handbuch** (`src/handbuch/`, Layout breit): für Amtsträger*innen, z. B. `/handbuch/stupa/`. Gliederung: Rolle (Rechte und Pflichten) · Ablauf vor/in/nach der Sitzung · Tagesordnungspunkte (je Punkt: Aufgabe · Worauf achten · Mehrheit) · Mehrheiten · Ideen für Anträge (mit Grundlage) · Wie es im Alltag läuft.
- **Glossar** (`src/glossar/`, Layout breit): Begriffserklärung mit `namen:`, damit der Begriff überall anklickbar wird (z. B. `Statusgruppe`).
- Geplant: Mitmachen (Hochschulgruppen). Menüpunkte in `src/_data/site.json` haben dann eine URL.

- **Texte** (`src/texte/texte.njk`): Für jedes Dokument mit `datei` in `src/_data/dokumente.json` entsteht automatisch `/texte/<id>/` mit dem PDF eingebettet (Link zum Original nur klein). Das Ordnungs-Raster verlinkt dorthin, solange es keine Erklärseite gibt. Sprung zu einer Seite: `/texte/satzung/#seite=9`. Gibt es eine Ordnungsseite mit `doc: <id>`, verweist die Textseite darauf.
- **Startseite und Reiter** (`layouts/start.njk`, Feld `ansicht`): Start, Gremien, Ordnungen und Playbooks sind dieselbe Seite. Gremien/Ordnungen: Grafik eingeklappt, Raster offen; Playbooks: scrollt zu `#playbooks`. Ein Klick auf Grafikfeld oder Rasterchip lädt die Seite darunter (`src/assets/unten.js`, URL `?zeige=`); zweiter Klick auf dasselbe Feld hebt die Markierung auf. Links mit `data-merken` (z. B. „Ganze Seite öffnen“) merken die Stelle; auf der Zielseite erscheint „← Zurück zu …“.
- **Beratung:** Die Seite `/faq/` listet alle FAQs; das Thema ist der zweite Teil von `kicker` (`FAQ · <Thema>`). Die Startseite zeigt unter der Grafik nur vier Einstiege nach Rolle (Problem, StuPa, AStA, Fachschaft), die Vernetzungsgrafik bleibt oben. Gültige Themen: Studium & Prüfungen, Geld & Semesterbeitrag, Arbeiten an der TU, Mitreden in der Studierendenschaft. Der Menüpunkt zu `/faq/` heißt „Beratung“.
- **Gremium, Abschnitt 5** enthält immer zusätzlich `<h3>Wie es im Alltag läuft</h3>` (mit `<p class="note">Aus der Praxis, keine Vorschrift.</p>`) und `<h3>Wenn du drin sitzt: worauf achten</h3>`: ein realistisches Bild von Routine und echtem Spielraum, tauglich für eine öffentliche Seite. Rechtsaussagen darin trotzdem mit Paragraf.

Faustregel: FAQ = Einzelne*r setzt eine bestehende Regel durch. Playbook = Gruppe ändert eine Regel. Jede FAQ verlinkt ihr Playbook über die gemeinsame Ordnung.

## Frontmatter

```yaml
title: "Fakultätsrat"
kicker: "Gremium · Akademische Selbstverwaltung · Fakultät"
farbe: a            # a akademisch, s studentisch, b Beschäftigte, w Studierendenwerk, l Land
raster: Fakultätsrat  # exakter Name im Raster (auch Zeile Land) -> Feld wird automatisch verlinkt
summary: "Ein Satz für Karten und Suchmaschinen."
lead: "Zwei bis drei Sätze, das Wichtigste zuerst."
aside:
  - titel: Auf einen Blick
    punkte: ["…"]
  - titel: Rechtsgrundlagen
    punkte: ["…"]
  - titel: Siehe auch
    punkte: ["<a href=\"/ordnungen/pruefungsordnung/\">Prüfungsordnung</a>"]
stand: "2. Dezember 2026"
namen: ["Fakultätsrat", "Fakultätsrats"]  # Schreibweisen, die im Text automatisch zur Vorschau verlinkt werden
```

Namen aus Titel und `namen:` (und `namen` in `dokumente.json`) werden auf allen Seiten im Lesetext beim ersten Vorkommen verlinkt; ein Klick öffnet seitlich eine Vorschau (`src/assets/vorschau.js`, Liste: `/namen.json`). Auch normale Links im Lesetext auf Inhaltsseiten (Gremien, Ordnungen, Texte, Glossar, Handbuch, FAQ, Playbooks) öffnen zuerst diese Vorschau; jeder Sprung auf eine andere Seite merkt die Stelle, dort erscheint „← Zurück zu …“. Fachwörter, die Laien nicht kennen, bekommen eine Glossarseite mit `namen:`. Paragrafen immer mit `data-doc`/`data-stelle` verlinken (Helfer zum Finden der Stelle: `tools/stelle.py`). Die Startseite zeigt `src/_data/verfahren/uebersicht.js` (ohne Schritte, mit `kanten`); ein Klick auf ein Feld lädt dessen `url` unter die Grafik.

## Bausteine (CSS-Klassen)

- `table.stack` mit `data-l` an jeder Zelle: Tabelle, die auf dem Handy zu Karten wird.
- `div.route` mit 4 `<div><b>Station</b><span>Was passiert</span></div>`: nummerierter Weg.
- `p.note`: Hinweisbox. `span.ass`: Annahme / noch zu prüfen (kursiv, grau).
- `ol.steps`: Schrittliste.
- Sitzverteilung als farbige Kästchen: `{% set sitzeTitel = "…" %}{% set sitze = [["prof",8],["wm",3],["mtv",1],["stud",3]] %}{% set gewicht = false %}{% set sitzeText = "…" %}{% include "sitze.njk" %}` (optional `gewicht` wie `sitze` für gewichtete Stimmen; weitere Schlüssel `ext`, `ohne`). Alle vier Variablen jedes Mal setzen. `span.sg-chip.sg-stud` u. a.: Statusgruppe als farbiges Etikett.
- Raster mit Weg: `{% set weg = "<schlüssel>" %}{% set aktiv = true %}{% set toggleId = "" %}{% include "raster.njk" %}`; Wege stehen in `src/_data/gremienraster.json` (die Datei heißt nicht `raster.json`, weil der Name sonst das Frontmatter-Feld `raster:` überdeckt). Das Raster der Gesetze und Ordnungen steht in `src/_data/ordnungsraster.json`; Ordnungsseiten verlinken sich dort ebenfalls über `raster: <Name>`.

## Offizielle Seiten und „Wer sitzt drin“

- **Offizielle Seiten:** Links zu TU, AStA, StuPa und Studierendenwerk stehen zentral in `src/_data/anlaufstellen.json` (Schlüssel → Quelle, Titel, URL, Kurztext, Thema; `gelesen` = Prüfdatum). Eine Seite bindet sie per Frontmatter ein: `offiziell: ["asta-hilfsfonds", "stw-notfallhilfe"]`; das Layout zeigt dann den Kasten „Offizielle Seiten“. Die Seite `/wegweiser/` listet alle Einträge nach Thema und zeigt, welche Seiten hier sie verwenden. In FAQ-Abschnitt „Wer hilft“ die passende Unterseite direkt verlinken.
- **Wer sitzt drin:** eine Datei je Gremium `src/_data/besetzung/<dateiname der Seite>.json` mit `stand`, `quellen` (Text + URL), `gruppen` (`titel`, optional `sg` für die Farbe, `personen` mit `name`, `rolle`, optional `url`; `url` auch je Gruppe) und `hinweis`. Jeder Name ist ein Link: auf die eigene Seite der Person (bisher nur beim Rektorat vorhanden), sonst auf die Seite der Gruppe, sonst auf die Quelle. Eingebunden am Ende von Abschnitt 3 mit `{% include "besetzung.njk" %}`. Nur Namen übernehmen, die auf der offiziellen Seite selbst stehen (im Browser gelesen, nicht aus Suchmaschinen-Zusammenfassungen), mit Lesedatum. Keine Namen von AStA-Beschäftigten (Stellenplan), nur gewählte Referent*innen.

## Inhaltliche Regeln

- Interne Links immer absolut ohne Repo-Namen (`/gremien/studienbeirat/`); das Base-Plugin ergänzt den Pfad.
- Jede Rechtsaussage mit Paragraf belegen. HG NRW verlinken: https://recht.nrw.de/lrgv/gesetz/04082026-hochschulgesetz-hg/
- Im Fließtext „Statusgruppe“ schreiben, nicht nur „Gruppe“ (in Zitaten bleibt der Gesetzeswortlaut).
- Ungeprüftes als `<span class="ass">` kennzeichnen, nichts erfinden.
- Quellen der Studierendenschaft und TU (Satzung, Grundordnung, Ordnungen) liegen im Projektordner des Betreibers; neuere Fassung schlägt ältere.
- Nach Änderungen `npm run build` ausführen; der Build muss fehlerfrei durchlaufen.
