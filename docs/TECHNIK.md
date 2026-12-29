# Technische Dokumentation

TypeScript (streng), Vite, Canvas 2D für die Welt, HTML/CSS für Menüs, WebAudio für Musik und Klang. Es gibt keine Laufzeitabhängigkeiten und keine externen Dateien: Bilder, Karten und Musik entstehen beim Spielen aus festen Startwerten und sehen deshalb immer gleich aus.

## Module

| Ordner | Aufgabe |
|---|---|
| `src/core` | Zufall mit Startwert (`rng`), Ereignisse und Fehlerprotokoll (`util`), Tastatur und Touch (`input`) |
| `src/data` | Alle Inhalte: Typen, Attacken, Fähigkeiten, Gegenstände, Regionen, Lumis, Legenden, Trainer, Geschichte, Missionen, Erfolge |
| `src/systems` | Regeln: Lumi-Werte, Entwicklung, Zucht, Spielzustand, Fortschritt, Speichern |
| `src/battle` | Kampf (`engine`), Gegner (`ai`), Fang (`capture`); ohne Bezug zur Oberfläche |
| `src/world` | Gebiete und Verbindungen (`world`), Karten (`mapgen`), Begegnungen (`encounters`) |
| `src/gfx` | Pixelbilder für Lumis, Menschen und Umgebung |
| `src/audio` | Musik und Klänge |
| `src/scenes` | Welt, Kampfszene, Abläufe (Geschichte, Entwicklung, Liga) |
| `src/ui` | Menüs, Karte, Dienste, Titel, Dialoge |
| `src/main.ts` | Start, Hauptschleife, HUD |

**Ein Kampf** ist eine reine Rechnung: `new Battle(cfg)`, `start()`, `turn(aktionen)`. Jede Runde liefert Ereignisse, die `battle-scene` abspielt. Gleicher Startwert und gleiche Aktionen ergeben denselben Kampf.

**Ereignisse** (`bus` in `core/util`) verbinden die Systeme: Ein Fang meldet `caught`, darauf reagieren Missionen und Erfolge.

**Abläufe** laufen immer über `run()` in `scenes/ctx.ts`. So kann nie ein zweiter Dialog in einen Kampf platzen.

## Inhalte erweitern

- **Attacke:** Zeile in `RAW` in `data/moves.ts` (Format steht darüber).
- **Gegenstand:** `add(...)` in `data/items.ts`.
- **Mission:** Eintrag in `data/quests.ts`.
- **Abschnitt der Geschichte:** `st(...)` in `STORY`. Die Reihenfolge der Liste ist die Reihenfolge im Spiel; Spielstände merken sich die Position, neue Abschnitte also nur hinten anfügen.
- **Lumis:** Neue Familien hinten anfügen, denn Spielstände speichern die Nummer.
- **Region:** Eintrag in `data/regions.ts`; Karten, Fundorte und Trainer folgen daraus.

Danach `npm test` und `npm run anforderungen` ausführen.

## Spielstände

IndexedDB, ersatzweise localStorage, ersatzweise nur Arbeitsspeicher. Jeder Stand trägt Version und Prüfsumme. Vor dem Überschreiben rückt der alte Stand in zwei Sicherungen. `migrate()` in `systems/save.ts` ergänzt fehlende Felder älterer Stände. Bei geändertem Format `VERSION` in `systems/state.ts` erhöhen.

## Grafik

Aufbau, Ablauf und Qualitätsstufen der 2D- und 3D-Grafik stehen in [GRAFIK.md](GRAFIK.md).

## Tests

- `npm test`: jede Karte auf Erreichbarkeit, jede Attacke und Fähigkeit im Kampf, jede Entwicklung, Fang, Zucht, Speichern, Geschichte.
- `npm run e2e`: spielt Geschichte, Dienste, Kämpfe, Menüs und Touch-Formate über die echte Oberfläche. Das Team ist dabei künstlich stark und wird versorgt, geprüft wird also der Ablauf und nicht die Schwierigkeit. Einzelne Szenarien: `node tools/e2e.mjs g1a hoch`. Zuerst `npm run dev` starten; andere Adresse über `URL=…`.
- `tools/balance.ts`: simuliert eine durchschnittliche Reise für die Schwierigkeit.

`window.lumoria` ist der Zugang für diese Tests. Er erlaubt auch Schummeln; im Einzelspieler ist das unkritisch.

## Leistungsmessung
`src/core/leistung.ts` misst jeden 3D-Kampf: Bilder je Sekunde, lange Bilder und was dabei gerade geschah. Die letzten fünf Berichte liegen nur im Browser des Geräts (Einstellungen → Leistung). Der Leistungstest (`src/ui/leistungstest.ts`) spielt feste Szenen in beiden Stilen und schlägt eine Einstellung vor.

## Leben in der Stadt
`src/systems/leben.ts` gibt Bewohnern Berufe mit Orten für Früh, Tag, Abend und Nacht. Beim Wechsel suchen sie per Breitensuche ihren Weg, nachts verschwinden viele im Haus. Auftraggeber bleiben immer erreichbar. `src/ui/minispiele.ts` enthält Angeln, Rennen, Chor und Beerenregen auf einer gemeinsamen Bühne; die Spielleitung steht in jeder Stadt.
