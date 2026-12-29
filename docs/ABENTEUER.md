# Arenen, Geschichte, Liga und Spezialkämpfe

Übersicht der Abenteuer-Erweiterung. Enthält Lösungen und Verstecke.

## Arenen
- 40 Arenen, je zwei Rätsel aus acht Arten (Schalter, Reihenfolge, Typenfrage, Lichterkette, Eis, Fließbänder, Sprungfelder, Suche). Ein Löser prüft jedes Rätsel im Test (`src/world/gyms.ts`).
- Drei bis vier Trainer vor jeder Arenaleitung. Der Arena-Kenner am Eingang nennt Regel, Schwächen und Lösung.
- 65 Figuren (40 Arenaleitungen, 20 Top Vier, 5 Champions) mit Vorgeschichte, Wesen, Kleidung, Kampfstil, eigener Regel und eigenem Kampfthema: `src/data/figuren.ts`.
- Begegnungen unterwegs: einmal nach dem Orden, einmal nach dem Finale. Rückkämpfe werden stärker und nutzen Verwandlungen.

## Kampfregeln und Verwandlungen (`src/battle/rules.ts`)
| Verwandlung | Erhalten durch | Vorteil | Nachteil |
|---|---|---|---|
| Resonanz | 8. Orden Grünmark | dauerhaft höhere Werte, neue Fähigkeit | nur bestimmte Arten |
| Titanform | 4. Orden Korallia | +40 % KP, Titanenschläge | drei Runden, danach langsamer |
| Elementarform | 4. Orden Sandrakesh | Kernelement stark erhöht, reiner Typ | zerbricht beim Auswechseln |
| Einklang | Kapitel „Der falsche Ton“ | stärkste Form | kostet jede Runde KP |

Je Seite und Kampf ist nur eine Verwandlung erlaubt. Simulation mit je 160 sonst gleichwertigen Kämpfen: 64 % Siege mit Titanform, 58 % mit Elementarform.

16 Element-Kombinationen (z. B. Flut, dann Blitz) geben Zusatzschaden und eine Wirkung. Alle 30 Legenden haben zwei eigene Kampfphasen.

## Organisationen und Kapitel (`src/data/orden.ts`)
Die Stille, Wurzelbund, Gezeitenkartell, Sonnenkonsortium, Rissgänger, Fortissimo. Je Gruppe vier Kapitel, insgesamt 24. Entscheidungen wirken dauerhaft auf Preise, Erfahrung oder schillernde Lumis der Region und verändern spätere Szenen.

## Geheimes (`src/data/geheim.ts`)
Sechs geheime Champions und acht verborgene Titanen. Hinweise stehen in der Chronik.

## Wettbewerbe (`src/data/cups.ts`)
13 Wettbewerbe im Turnierbaum mit acht Plätzen (Region, international, Doppel, Team, Sonderregeln, Einladung, vier Jahreszeitenpokale), dazu die Weltmeisterschaft, regionale Turniere, Bosskampf der Woche und Weltrangliste.

## Grenzen
- Die Simulation prüft Stärkeverhältnisse, ersetzt aber keine Testspieler.
- Musik entsteht nach Regeln im Browser. Ob sie gefällt, lässt sich nicht automatisch prüfen.
- Die Kreaturenmodelle entstehen rechnerisch: 44 Baupläne, darauf je Familie und Art eigene Merkmale und ein eigener Körperbau. Kleinster Umrissunterschied zweier Arten 1,4 % der Größe, im Mittel 5,6 % (`tools/formen.ts`).
- Zwei 3D-Stile: Zeichentrick (leicht) und Realistisch (Fell, Relief, Spiegelung). Fotorealismus auf Filmniveau ist im Browser mit selbst erzeugten Modellen nicht erreicht.
- Weltmeisterschaft, gemessen mit `tools/wm.ts` (160 Läufe, Level-100-Teams, Computerspieler): 39 % Titel mit ordentlich, 49 % mit sehr gut trainiertem Team; nach vier Titeln rund 10 %.
