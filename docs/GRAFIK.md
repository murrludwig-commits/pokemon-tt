# Grafik und Animation

**Grundregel:** Die Spielwelt, Menüs und Entwicklungen sind 2D-Pixelgrafik. Nur aktive Kämpfe sind dreidimensional.

## Gemeinsamer Entwurf

`src/gfx/design.ts` beschreibt jede Kreatur einmal: Bauplan, Farben, Proportionen, Familienmerkmale, Muster. Daraus entstehen das 2D-Sprite (`src/gfx/creature-sprite.ts`) und das 3D-Modell (`src/battle3d/models.ts`). Beide zeigen dadurch dasselbe Wesen.

Bei Personen übernimmt `src/gfx/person.ts` diese Rolle: zwölf Schnitte, neun Kopfbedeckungen, zehn Beiwerke, Augenfarben und drei Altersstufen. Weltfigur und Porträt (`src/gfx/human.ts`) sowie der 3D-Trainer (`src/battle3d/human3d.ts`) lesen dieselben Angaben. Spieler ändern ihr Aussehen bei Spielbeginn oder später über Trainerkarte → Kleiderschrank.

## 3D-Kampf (`src/battle3d/`)

| Datei | Aufgabe |
|---|---|
| `mesh.ts` | Modellierer: weiche Formen verschmelzen zu einer geschlossenen Haut, dazu Hörner, Federn, Kristalle; alles an einem Skelett |
| `models.ts` | Zwölf Körperbaupläne, 44 Kreaturengattungen, Typenschmuck, Familienmerkmale, Sonderformen |
| `material.ts` | Selbst gezeichnete Oberflächen, Muster je Bildpunkt, Randlicht, Schillern |
| `creature.ts` | Ruhebewegung, Eigenheiten, 24 Angriffsbewegungen, 9 Reaktionen, Zustände |
| `choreo.ts` | Regieplan: Bewegung, Wirkung, Kamera und Zahlen für jede Attacke |
| `effects.ts`, `particles.ts` | Strahlen, Wellen, Säulen, Stürme, Schilde, Teilchen |
| `arena.ts` | Schauplätze je Lebensraum, Region, Tageszeit und Ort; Arenen, Liga, Stadion |
| `human3d.ts` | Trainerfiguren aus dem Aussehen der 2D-Figuren |
| `stage.ts` | Renderer, Kamera, Licht, Wetter, Fangen, Aufräumen |

Die Kampfregeln in `src/battle/` kennen die Darstellung nicht. Sie senden Ereignisse und Regiehinweise (`cue`), die `src/scenes/battle-scene.ts` an die Bühne weitergibt.

## Ablauf eines Kampfs

1. Pixelblende deckt die 2D-Welt ab (`src/scenes/transition.ts`).
2. Dahinter wird das 3D-Modul geladen (beim ersten Kampf rund 800 KB, komprimiert etwa 220 KB) und der Schauplatz gebaut.
3. Kampf mit Ergebnis und Siegerpose.
4. Blende, 3D wird freigegeben, die 2D-Welt erscheint an derselben Stelle.

Ohne WebGL oder bei verlorenem Grafikkontext läuft der Kampf in 2D weiter.

## Darstellung und Tempo
- Zeichentrick-Schattierung mit weichen Lichtstufen, Glanzpunkt, Randlicht und feiner Kontur (`material.ts`). Das ersetzt die frühere physikalische Beleuchtung und Umgebungsspiegelung.
- Grafikprogramme der Attacken bleiben dauerhaft geladen (`effectStock`), damit keine Attacke beim ersten Einsatz stockt.
- Modelle der übrigen Teammitglieder entstehen während des Kampfs in Zeitscheiben (`workModels`).
- Die Auflösung folgt der gemessenen Bildzeit und wird für den nächsten Kampf gemerkt.
- Vergleich in Softwaregrafik bei gleicher Auflösung: Wiese 775 → 287 ms, Arena 872 → 372 ms je Bild. Werte auf echter Hardware wurden nicht gemessen.

## Einzelentwürfe
- `src/gfx/einzel.ts` beschreibt 45 Starter und 30 Legenden einzeln: Proportionen, Farben, Augen, Körperbau, Merkmale und eine eigene Geste.
- `src/gfx/merkmale.ts` beschreibt jedes Merkmal einmal räumlich. Ein 2D-Stift (`creature-sprite.ts`) und ein 3D-Stift (`models.ts`) setzen es um, deshalb passen Weltbild und Kampfmodell zusammen.
- `src/gfx/familien.ts` enthält je einen Entwurf für die 405 übrigen Familien. Die Merkmale wachsen mit der Stufe, Abzweigungen und Regionalformen tragen zusätzlich ein Merkmal ihres Elements. Ihre Gesten ergeben sich aus Element und Körperbau.
- Die Körper entstehen weiterhin rechnerisch aus Bauplänen; sie sind nicht von Hand modelliert.
- Alle Lumis mit Unterkiefer haben eine echte Maulspalte mit Rachen (`mesh.ts`, `maul`).

## Trainer in 3D
`src/battle3d/human3d.ts`: Schädel, Kiefer, Nase, Lippen, Lider, Brauen und einzelne Finger. Mimik (ruhig, fröhlich, streng, traurig, rufend) und Blinzeln laufen über Gesichtsknochen.

## Realistischer Stil
- Wählbar unter Einstellungen → Darstellung → 3D-Stil; automatisch nur bei hoher Kampfgrafik.
- Fell aus 7 bis 12 Hüllen mit einzelnen Haaren, Relief für Schuppen, Haut, Fels und Kleidung, Spiegelung des Himmels, Lichtdurchlass, Rasen aus Halmen, Bäume aus einzelnen Blättern.
- Preis in Softwaregrafik: rund 40 % mehr Zeit je Bild als Zeichentrick auf hoher Stufe.

## Aussetzer
Gemessen mit viermal verlangsamtem Prozessor: längster Hänger 240 → 34 ms. Ursachen waren Modellbau am Stück, Neuübersetzen von Grafikprogrammen je Kampf (11 → 2) und häufige Auflösungswechsel. `tests/graphics.test.ts` prüft die Zeitscheiben.

## Qualitätsstufen

Einstellungen → Anzeige → 3D-Kampfgrafik: Automatisch, Sparsam, Mittel, Hoch. „Automatisch“ wählt nach Gerät und senkt bei niedriger Bildrate Auflösung und Schatten. „Weniger Bewegung“ schaltet Kamerafahrten und Wackeln ab.

## Prüfen

- `npm test` prüft unter anderem: jedes Sprite und jedes 3D-Netz ist einmalig, alle Netze sind geschlossen, jede Attacke hat eine eigene Inszenierung.
- `npm run dev` und danach `npm run grafik` spielt alle Arten und Attacken im Browser durch und misst Speicher und Übergänge.

## Grenzen

- Die Modelle entstehen rechnerisch aus Bauplänen. Sie sind einmalig, aber nicht einzeln von Hand modelliert.
- Gemessen wurde nur mit Softwaregrafik. Bildraten auf echten Handys und Grafikkarten sind ungeprüft.
- Die Einzeldatei `lumoria.html` enthält das 3D-Modul bereits; nur die Fassung mit mehreren Dateien lädt es bei Bedarf nach.

## Fremde Bestandteile

Als Bibliothek wird three.js (MIT-Lizenz) verwendet. Alle Modelle, Bilder und Effekte sind selbst erzeugt.
