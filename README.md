# LUMORIA – Das Lied und die Stille

Ein eigenständiges 2D-Monster-Sammel-Rollenspiel für den Browser: deutsch, Einzelspieler, Pixelgrafik aus der Vogelperspektive, rundenbasierte Kämpfe. Welt, Kreaturen, Figuren, Bilder und Musik sind eigens für dieses Spiel entstanden. Es verwendet keine Inhalte anderer Spiele.

## Sofort spielen

```bash
npm install
npm run dev        # Entwicklungsserver, Adresse steht im Terminal
```

Oder die fertige Fassung bauen: `npm run build`. Danach reicht die einzelne Datei `dist/lumoria.html`, sie läuft auch per Doppelklick.

## Was drin ist

- 5 Hauptregionen plus Azur-Atoll, Nullraum und Verklungene Stadt, 164 Gebiete und 545 Karten mit betretbaren Gebäuden
- 1.044 Lumis mit Werten, Attacken, Fundorten, Geschichte und eigenem Pixelbild; Schillernde, Regional-, Zeit-, Wetter-, Element-, Boss- und Resonanzformen
- 18 Typen, 289 Attacken, 90 Fähigkeiten, 216 Gegenstände, 13 Entwicklungsarten
- 2D-Pixelwelt, 3D-Kämpfe: eigenes 3D-Modell je Art, eigene Inszenierung je Attacke, Schauplätze je Lebensraum und Region
- Kämpfe eins gegen eins bis drei gegen drei, Wetter, Bodenfelder, fünf KI-Stufen
- 40 Arenen mit Rätseln und eigenen Kampfregeln, 5 Ligen, 6 geheime Champions, 13 Wettbewerbe im Turnierbaum, Weltmeisterschaft, Kampfturm
- 4 Verwandlungen (Resonanz, Titanform, Elementarform, Einklang), 16 Element-Kombinationen, Legenden mit eigenen Kampfphasen
- Hauptgeschichte mit 71 Abschnitten, 24 Kapitel um sechs Organisationen mit Folgen, 128 Nebenmissionen, Tages- und Wochenmissionen, 108 Erfolge
- Zucht, Fossilien, Forschung, Boxen, Handel, Begleiter, Schnellreise
- Tastatur, Maus und Touch; automatisches Speichern mit zwei Sicherungen je Platz

## Dokumentation

| Datei | Inhalt |
|---|---|
| [docs/ANFORDERUNGEN.md](docs/ANFORDERUNGEN.md) | Checkliste mit über 1.000 geprüften Anforderungen und ehrlichem Status |
| [docs/TECHNIK.md](docs/TECHNIK.md) | Aufbau, Module, Daten erweitern, Tests |
| [docs/GRAFIK.md](docs/GRAFIK.md) | 2D- und 3D-Grafik: Aufbau, Prüfung, Grenzen |
| [docs/ABENTEUER.md](docs/ABENTEUER.md) | Arenen, Organisationen, Verwandlungen, Geheimnisse, Turniere |
| [docs/HOSTING.md](docs/HOSTING.md) | Installation und Veröffentlichung |

Eine Spielhilfe steht im Spiel unter „Hilfe“.

## Befehle

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklungsserver |
| `npm run build` | Typprüfung, Build und Einzeldatei |
| `npm test` | Regel-, Daten- und Kartentests |
| `npm run e2e` | Durchlauf im echten Browser (Server muss laufen, Playwright nötig) |
| `npm run grafik` | 3D-Modelle, Attacken, Speicher und Übergänge im Browser prüfen (Server muss laufen) |
| `npm run anforderungen` | Checkliste neu prüfen und schreiben |
| `npx vite-node tools/balance.ts` | Schwierigkeitskurve simulieren |
