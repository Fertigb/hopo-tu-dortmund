# Hochschulpolitik an der TU Dortmund

Informationsseite für Studierende: Wer entscheidet was an der TU Dortmund, welche Ordnungen gelten, und wie man als Einzelne*r (FAQ) oder als Gruppe (Playbook) etwas erreicht.

Studentisches Projekt, kein Angebot der TU Dortmund. Keine Rechtsberatung.

## Wie die Seite online kommt

Jede Änderung auf dem Branch `main` wird automatisch gebaut und auf den Branch `gh-pages` gelegt (siehe Reiter „Actions“); GitHub Pages zeigt diesen Branch an. Nach ein bis zwei Minuten ist sie live.

## Wo was liegt

| Ordner / Datei | Inhalt |
|---|---|
| `src/gremien/` | Gremienseiten (je eine Datei pro Gremium) |
| `src/ordnungen/` | Seiten zu Gesetzen und Ordnungen |
| `src/faq/` | FAQ: eine bestehende Regel für sich durchsetzen |
| `src/playbooks/` | Playbooks: als Gruppe eine Regel ändern |
| `src/_data/gremienraster.json` | Das Gremien-Raster auf der Startseite und die „Wege“ |
| `src/_data/site.json` | Seitentitel, Hinweisleiste, Menü, Fußzeile |
| `src/_includes/` | Layouts (Aussehen aller Seiten) |
| `src/assets/` | Stylesheet und Skript |

Regeln für neue Seiten stehen in `CLAUDE.md`.

## Lokal ansehen (optional)

```
npm install
npm start
```
Dann http://localhost:8080 öffnen.
