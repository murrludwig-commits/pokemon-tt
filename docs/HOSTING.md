# Installation und Hosting

## Voraussetzungen

Node.js 22 oder neuer zum Bauen. Zum Spielen genügt ein aktueller Browser.

```bash
npm install
npm run build
```

In `dist/` liegen danach zwei gleichwertige Fassungen:

| Datei | Wofür |
|---|---|
| `lumoria.html` | Alles in einer Datei. Verschicken, doppelklicken, hochladen. |
| `index.html` und `assets/` | Für Webserver, wird besser zwischengespeichert. |

## Veröffentlichen

Das Spiel ist rein statisch und braucht weder Datenbank noch Serverprogramm. Alle Pfade sind relativ, es läuft also auch in einem Unterordner.

- **Eigener Webspace:** Inhalt von `dist/` hochladen.
- **Netlify, Vercel, Cloudflare Pages:** Repository verbinden, Befehl `npm run build`, Ordner `dist`.
- **GitHub Pages:** `dist/` über eine Pages-Aktion veröffentlichen.

HTTPS wird empfohlen. Örtlich testen: `npm run preview`.

## Wichtig zu Spielständen

- Stände liegen nur im Browser des Spielers und gehören zur Webadresse. Bei einem Umzug auf eine andere Adresse gehen sie nicht mit; dafür gibt es „Als Code sichern“ unter Spielstände.
- Wer Browserdaten löscht oder im privaten Fenster spielt, verliert die Stände.
