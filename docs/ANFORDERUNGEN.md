# Entwicklungs-Checkliste

Diese Datei wird mit `npm run anforderungen` erzeugt. Sie prüft **2272 Anforderungen** am echten Spielinhalt.
„Erfolgreich getestet“ heißt: Eine automatische Prüfung lief gerade fehlerfrei. „Bereits umgesetzt“ heißt: eingebaut, aber ohne eigenen automatischen Nachweis.

| Status | Anzahl |
|---|---|
| ✅ Erfolgreich getestet | 2227 |
| 🟦 Bereits umgesetzt | 36 |
| 🟨 In Bearbeitung | 1 |
| ⬜ Noch offen | 8 |
| 🟥 Fehlerhaft | 0 |

## Bereiche

| Bereich | ✅ | 🟦 | 🟨 | ⬜ | 🟥 |
|---|---|---|---|---|---|
| Welt und Regionen | 80 | 1 | 0 | 0 | 0 |
| Städte und Orte | 214 | 0 | 0 | 0 | 0 |
| Routen | 108 | 0 | 0 | 0 | 0 |
| Höhlen, Tiefen und Geheimgebiete | 59 | 0 | 0 | 0 | 0 |
| Kreaturen | 51 | 0 | 0 | 0 | 0 |
| Typen | 37 | 0 | 0 | 0 | 0 |
| Attacken | 90 | 0 | 0 | 0 | 0 |
| Fähigkeiten | 108 | 0 | 0 | 0 | 0 |
| Entwicklungen | 18 | 0 | 0 | 0 | 0 |
| Formen | 13 | 0 | 0 | 0 | 0 |
| Legendäre Lumis | 120 | 0 | 0 | 0 | 0 |
| Fangsystem | 24 | 0 | 0 | 0 | 0 |
| Inventar | 12 | 0 | 0 | 0 | 0 |
| Wirtschaft | 12 | 0 | 0 | 0 | 0 |
| Trainer | 24 | 0 | 0 | 0 | 0 |
| Arenen | 80 | 0 | 0 | 0 | 0 |
| Liga | 25 | 0 | 0 | 1 | 0 |
| Arenaleitungen | 160 | 0 | 0 | 0 | 0 |
| Top Vier | 80 | 0 | 0 | 0 | 0 |
| Champions | 20 | 0 | 0 | 0 | 0 |
| Arenarätsel | 80 | 0 | 0 | 0 | 0 |
| Organisationen | 6 | 0 | 0 | 0 | 0 |
| Kapitel der Organisationen | 33 | 0 | 0 | 0 | 0 |
| Verborgene Titanen | 8 | 0 | 0 | 0 | 0 |
| Geheime Champions | 6 | 0 | 0 | 0 | 0 |
| Turniere | 13 | 0 | 0 | 0 | 0 |
| Leben in der Stadt | 11 | 0 | 0 | 0 | 0 |
| Leistung | 3 | 0 | 0 | 1 | 0 |
| Einzelentwürfe | 75 | 0 | 0 | 0 | 0 |
| Verwandlungen | 34 | 0 | 0 | 0 | 0 |
| Element-Kombinationen | 16 | 0 | 0 | 0 | 0 |
| Hauptgeschichte | 71 | 0 | 0 | 0 | 0 |
| Nebenmissionen | 128 | 0 | 0 | 0 | 0 |
| Erfolge und Sammlungen | 125 | 0 | 0 | 0 | 0 |
| Musik und Klang | 29 | 7 | 0 | 0 | 0 |
| Kampfsystem | 29 | 3 | 0 | 0 | 0 |
| Speichern | 7 | 0 | 0 | 0 | 0 |
| Benutzeroberfläche | 11 | 0 | 0 | 0 | 0 |
| Einrichtungen und Dienste | 32 | 0 | 0 | 0 | 0 |
| Geräte und Bedienung | 24 | 0 | 0 | 3 | 0 |
| Tageszeit und Wetter | 3 | 0 | 0 | 0 | 0 |
| Forschung | 2 | 0 | 0 | 0 | 0 |
| Erkundung und Bewegung | 0 | 4 | 0 | 0 | 0 |
| Grafik: 3D-Kämpfe | 14 | 6 | 0 | 1 | 0 |
| Grafik: Kreaturen | 90 | 0 | 0 | 0 | 0 |
| Grafik: Attacken | 18 | 0 | 0 | 0 | 0 |
| Grafik: Personen | 24 | 4 | 0 | 0 | 0 |
| Grafik: 2D-Welt | 0 | 7 | 0 | 0 | 0 |
| Qualität | 0 | 0 | 0 | 1 | 0 |
| Barrierefreiheit | 0 | 2 | 1 | 0 | 0 |
| Grafik | 0 | 2 | 0 | 1 | 0 |

## Noch offen, in Bearbeitung oder fehlerhaft

- ⬜ Noch offen: Grafik: 3D-Kämpfe – Bildrate auf echten Handys und Grafikkarten gemessen (hier stand nur Softwaregrafik zur Verfügung)
- ⬜ Noch offen: Geräte und Bedienung – Test auf echtem iPhone und iPad (Safari) (nur in Chromium mit simuliertem Touch geprüft)
- ⬜ Noch offen: Geräte und Bedienung – Test auf echten Android-Geräten (nur in Chromium mit simuliertem Touch geprüft)
- ⬜ Noch offen: Geräte und Bedienung – Test in Firefox (Browser stand in der Entwicklungsumgebung nicht zur Verfügung)
- ⬜ Noch offen: Qualität – Komplettdurchlauf von Hand durch einen Menschen (bisher automatische Durchläufe mit starkem Team)
- 🟨 In Bearbeitung: Barrierefreiheit – Vollständige Bedienung mit Bildschirmleser (Dialoge und Menüs sind beschriftet, die Spielwelt selbst nicht)
- ⬜ Noch offen: Grafik – Von Hand gezeichnete Einzelbilder für alle 1.044 Kreaturen (Arten desselben Bauplans sehen sich ähnlich)
- ⬜ Noch offen: Liga – Ranglisten gegen andere Menschen (Einzelspieler: Ranglisten laufen gegen Computerfiguren)
- ⬜ Noch offen: Leistung – Messung auf schwachen Mobilgeräten (noch nicht möglich)

## Welt und Regionen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1 | Grünmark: zehn Orte vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 2 | Grünmark: neun Hauptrouten vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 3 | Grünmark: mindestens eine Schleifenroute hinter einem Hindernis | ✅ Erfolgreich getestet | Datenprüfung |
| 4 | Grünmark: begehbare Höhle | ✅ Erfolgreich getestet | Datenprüfung |
| 5 | Grünmark: Unterwassergebiet | ✅ Erfolgreich getestet | Datenprüfung |
| 6 | Grünmark: geheime Einrichtung der Stille | ✅ Erfolgreich getestet | Datenprüfung |
| 7 | Grünmark: Heiligtum oder Ruine | ✅ Erfolgreich getestet | Datenprüfung |
| 8 | Grünmark: Geheimgebiet oder Insel | ✅ Erfolgreich getestet | Datenprüfung |
| 9 | Grünmark: mindestens drei Landschaftsarten | ✅ Erfolgreich getestet | Datenprüfung |
| 10 | Grünmark: eigene Kulturbeschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 11 | Grünmark: heimische Arten nur dieser Region (über 150) | ✅ Erfolgreich getestet | Datenprüfung |
| 12 | Grünmark: alle Gebiete zusammenhängend erreichbar | ✅ Erfolgreich getestet | Datenprüfung |
| 13 | Korallia: zehn Orte vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 14 | Korallia: neun Hauptrouten vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 15 | Korallia: mindestens eine Schleifenroute hinter einem Hindernis | ✅ Erfolgreich getestet | Datenprüfung |
| 16 | Korallia: begehbare Höhle | ✅ Erfolgreich getestet | Datenprüfung |
| 17 | Korallia: Unterwassergebiet | ✅ Erfolgreich getestet | Datenprüfung |
| 18 | Korallia: geheime Einrichtung der Stille | ✅ Erfolgreich getestet | Datenprüfung |
| 19 | Korallia: Heiligtum oder Ruine | ✅ Erfolgreich getestet | Datenprüfung |
| 20 | Korallia: Geheimgebiet oder Insel | ✅ Erfolgreich getestet | Datenprüfung |
| 21 | Korallia: mindestens drei Landschaftsarten | ✅ Erfolgreich getestet | Datenprüfung |
| 22 | Korallia: eigene Kulturbeschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 23 | Korallia: heimische Arten nur dieser Region (über 150) | ✅ Erfolgreich getestet | Datenprüfung |
| 24 | Korallia: alle Gebiete zusammenhängend erreichbar | ✅ Erfolgreich getestet | Datenprüfung |
| 25 | Sandrakesh: zehn Orte vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 26 | Sandrakesh: neun Hauptrouten vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 27 | Sandrakesh: mindestens eine Schleifenroute hinter einem Hindernis | ✅ Erfolgreich getestet | Datenprüfung |
| 28 | Sandrakesh: begehbare Höhle | ✅ Erfolgreich getestet | Datenprüfung |
| 29 | Sandrakesh: Unterwassergebiet | ✅ Erfolgreich getestet | Datenprüfung |
| 30 | Sandrakesh: geheime Einrichtung der Stille | ✅ Erfolgreich getestet | Datenprüfung |
| 31 | Sandrakesh: Heiligtum oder Ruine | ✅ Erfolgreich getestet | Datenprüfung |
| 32 | Sandrakesh: Geheimgebiet oder Insel | ✅ Erfolgreich getestet | Datenprüfung |
| 33 | Sandrakesh: mindestens drei Landschaftsarten | ✅ Erfolgreich getestet | Datenprüfung |
| 34 | Sandrakesh: eigene Kulturbeschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 35 | Sandrakesh: heimische Arten nur dieser Region (über 150) | ✅ Erfolgreich getestet | Datenprüfung |
| 36 | Sandrakesh: alle Gebiete zusammenhängend erreichbar | ✅ Erfolgreich getestet | Datenprüfung |
| 37 | Nordhjelm: zehn Orte vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 38 | Nordhjelm: neun Hauptrouten vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 39 | Nordhjelm: mindestens eine Schleifenroute hinter einem Hindernis | ✅ Erfolgreich getestet | Datenprüfung |
| 40 | Nordhjelm: begehbare Höhle | ✅ Erfolgreich getestet | Datenprüfung |
| 41 | Nordhjelm: Unterwassergebiet | ✅ Erfolgreich getestet | Datenprüfung |
| 42 | Nordhjelm: geheime Einrichtung der Stille | ✅ Erfolgreich getestet | Datenprüfung |
| 43 | Nordhjelm: Heiligtum oder Ruine | ✅ Erfolgreich getestet | Datenprüfung |
| 44 | Nordhjelm: Geheimgebiet oder Insel | ✅ Erfolgreich getestet | Datenprüfung |
| 45 | Nordhjelm: mindestens drei Landschaftsarten | ✅ Erfolgreich getestet | Datenprüfung |
| 46 | Nordhjelm: eigene Kulturbeschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 47 | Nordhjelm: heimische Arten nur dieser Region (über 150) | ✅ Erfolgreich getestet | Datenprüfung |
| 48 | Nordhjelm: alle Gebiete zusammenhängend erreichbar | ✅ Erfolgreich getestet | Datenprüfung |
| 49 | Zentralis: zehn Orte vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 50 | Zentralis: neun Hauptrouten vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 51 | Zentralis: mindestens eine Schleifenroute hinter einem Hindernis | ✅ Erfolgreich getestet | Datenprüfung |
| 52 | Zentralis: begehbare Höhle | ✅ Erfolgreich getestet | Datenprüfung |
| 53 | Zentralis: Unterwassergebiet | ✅ Erfolgreich getestet | Datenprüfung |
| 54 | Zentralis: geheime Einrichtung der Stille | ✅ Erfolgreich getestet | Datenprüfung |
| 55 | Zentralis: Heiligtum oder Ruine | ✅ Erfolgreich getestet | Datenprüfung |
| 56 | Zentralis: Geheimgebiet oder Insel | ✅ Erfolgreich getestet | Datenprüfung |
| 57 | Zentralis: mindestens drei Landschaftsarten | ✅ Erfolgreich getestet | Datenprüfung |
| 58 | Zentralis: eigene Kulturbeschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 59 | Zentralis: heimische Arten nur dieser Region (über 150) | ✅ Erfolgreich getestet | Datenprüfung |
| 60 | Zentralis: alle Gebiete zusammenhängend erreichbar | ✅ Erfolgreich getestet | Datenprüfung |
| 61 | Landschaft „Wiese“ kommt vor und hat Lumis | ✅ Erfolgreich getestet | Datenprüfung |
| 62 | Landschaft „Wald“ kommt vor und hat Lumis | ✅ Erfolgreich getestet | Datenprüfung |
| 63 | Landschaft „Küste“ kommt vor und hat Lumis | ✅ Erfolgreich getestet | Datenprüfung |
| 64 | Landschaft „Wüste“ kommt vor und hat Lumis | ✅ Erfolgreich getestet | Datenprüfung |
| 65 | Landschaft „Schnee“ kommt vor und hat Lumis | ✅ Erfolgreich getestet | Datenprüfung |
| 66 | Landschaft „Vulkan“ kommt vor und hat Lumis | ✅ Erfolgreich getestet | Datenprüfung |
| 67 | Landschaft „Gebirge“ kommt vor und hat Lumis | ✅ Erfolgreich getestet | Datenprüfung |
| 68 | Landschaft „Sumpf“ kommt vor und hat Lumis | ✅ Erfolgreich getestet | Datenprüfung |
| 69 | Landschaft „Stadt“ kommt vor und hat Lumis | ✅ Erfolgreich getestet | Datenprüfung |
| 70 | Landschaft „Höhle“ kommt vor und hat Lumis | ✅ Erfolgreich getestet | Datenprüfung |
| 71 | Landschaft „Unterwasser“ kommt vor und hat Lumis | ✅ Erfolgreich getestet | Datenprüfung |
| 72 | Landschaft „Nullraum“ kommt vor und hat Lumis | ✅ Erfolgreich getestet | Datenprüfung |
| 73 | Jahresfest „Neujahrsklang“: Termin, Geschenk und Bonus | ✅ Erfolgreich getestet | Kalenderprüfung |
| 74 | Jahresfest „Blütenfest“: Termin, Geschenk und Bonus | ✅ Erfolgreich getestet | Kalenderprüfung |
| 75 | Jahresfest „Fest der Laternenboote“: Termin, Geschenk und Bonus | ✅ Erfolgreich getestet | Kalenderprüfung |
| 76 | Jahresfest „Sonnenbasar“: Termin, Geschenk und Bonus | ✅ Erfolgreich getestet | Kalenderprüfung |
| 77 | Jahresfest „Erntedank“: Termin, Geschenk und Bonus | ✅ Erfolgreich getestet | Kalenderprüfung |
| 78 | Jahresfest „Geisternacht“: Termin, Geschenk und Bonus | ✅ Erfolgreich getestet | Kalenderprüfung |
| 79 | Jahresfest „Lichterwinter“: Termin, Geschenk und Bonus | ✅ Erfolgreich getestet | Kalenderprüfung |
| 80 | Jahresfest „Sternschnuppennacht“: Termin, Geschenk und Bonus | ✅ Erfolgreich getestet | Kalenderprüfung |
| 81 | Festschmuck in den Orten | 🟦 Bereits umgesetzt | im Browser begutachtet |

## Städte und Orte

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 82 | Tauheim (r1t0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 83 | Birkenfurt (r1t1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 84 | Moosgrund (r1t2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 85 | Glockenau (r1t3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 86 | Steinbruch (r1t4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 87 | Seeblick (r1t5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 88 | Fachwerk (r1t6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 89 | Nebelmoor (r1t7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 90 | Hochwacht (r1t8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 91 | Eichenthron (r1t9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 92 | Port Lagune (r2t0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 93 | Muschelbucht (r2t1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 94 | Palmira (r2t2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 95 | Riffstadt (r2t3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 96 | Kahuna (r2t4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 97 | Mangrova (r2t5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 98 | Sturmkap (r2t6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 99 | Atlantea (r2t7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 100 | Perlhafen (r2t8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 101 | Korallenthron (r2t9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 102 | Oasis Nur (r3t0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 103 | Dünenrast (r3t1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 104 | Basarabad (r3t2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 105 | Tonkrug (r3t3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 106 | Ruinas (r3t4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 107 | Tiefenfeste (r3t5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 108 | Glasbrand (r3t6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 109 | Sternwarte (r3t7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 110 | Mondsenke (r3t8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 111 | Sonnenthron (r3t9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 112 | Fjordheim (r4t0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 113 | Kiefernwacht (r4t1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 114 | Runenstein (r4t2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 115 | Schneeburg (r4t3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 116 | Gletschertor (r4t4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 117 | Dampfgrund (r4t5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 118 | Polarstation 7 (r4t6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 119 | Frosthöhl (r4t7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 120 | Sturmspitze (r4t8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 121 | Eisthron (r4t9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 122 | Neuhafen (r5t0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 123 | Schlotheim (r5t1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 124 | Neonia (r5t2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 125 | Kupferfeld (r5t3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 126 | Akademia (r5t4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 127 | Dampfkessel (r5t5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 128 | Untergrund (r5t6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 129 | Gartenring (r5t7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 130 | Himmelsturm (r5t8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 131 | Weltenthron (r5t9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 132 | Azur-Atoll · Kampfzone (r6z): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 133 | Tauheim: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 134 | Tauheim: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 135 | Tauheim: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 136 | Birkenfurt: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 137 | Birkenfurt: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 138 | Birkenfurt: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 139 | Moosgrund: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 140 | Moosgrund: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 141 | Moosgrund: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 142 | Glockenau: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 143 | Glockenau: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 144 | Glockenau: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 145 | Steinbruch: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 146 | Steinbruch: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 147 | Steinbruch: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 148 | Seeblick: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 149 | Seeblick: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 150 | Seeblick: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 151 | Fachwerk: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 152 | Fachwerk: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 153 | Fachwerk: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 154 | Nebelmoor: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 155 | Nebelmoor: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 156 | Nebelmoor: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 157 | Hochwacht: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 158 | Hochwacht: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 159 | Hochwacht: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 160 | Eichenthron: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 161 | Eichenthron: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 162 | Eichenthron: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 163 | Port Lagune: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 164 | Port Lagune: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 165 | Port Lagune: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 166 | Muschelbucht: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 167 | Muschelbucht: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 168 | Muschelbucht: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 169 | Palmira: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 170 | Palmira: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 171 | Palmira: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 172 | Riffstadt: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 173 | Riffstadt: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 174 | Riffstadt: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 175 | Kahuna: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 176 | Kahuna: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 177 | Kahuna: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 178 | Mangrova: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 179 | Mangrova: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 180 | Mangrova: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 181 | Sturmkap: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 182 | Sturmkap: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 183 | Sturmkap: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 184 | Atlantea: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 185 | Atlantea: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 186 | Atlantea: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 187 | Perlhafen: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 188 | Perlhafen: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 189 | Perlhafen: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 190 | Korallenthron: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 191 | Korallenthron: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 192 | Korallenthron: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 193 | Oasis Nur: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 194 | Oasis Nur: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 195 | Oasis Nur: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 196 | Dünenrast: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 197 | Dünenrast: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 198 | Dünenrast: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 199 | Basarabad: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 200 | Basarabad: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 201 | Basarabad: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 202 | Tonkrug: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 203 | Tonkrug: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 204 | Tonkrug: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 205 | Ruinas: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 206 | Ruinas: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 207 | Ruinas: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 208 | Tiefenfeste: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 209 | Tiefenfeste: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 210 | Tiefenfeste: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 211 | Glasbrand: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 212 | Glasbrand: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 213 | Glasbrand: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 214 | Sternwarte: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 215 | Sternwarte: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 216 | Sternwarte: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 217 | Mondsenke: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 218 | Mondsenke: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 219 | Mondsenke: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 220 | Sonnenthron: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 221 | Sonnenthron: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 222 | Sonnenthron: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 223 | Fjordheim: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 224 | Fjordheim: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 225 | Fjordheim: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 226 | Kiefernwacht: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 227 | Kiefernwacht: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 228 | Kiefernwacht: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 229 | Runenstein: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 230 | Runenstein: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 231 | Runenstein: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 232 | Schneeburg: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 233 | Schneeburg: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 234 | Schneeburg: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 235 | Gletschertor: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 236 | Gletschertor: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 237 | Gletschertor: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 238 | Dampfgrund: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 239 | Dampfgrund: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 240 | Dampfgrund: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 241 | Polarstation 7: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 242 | Polarstation 7: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 243 | Polarstation 7: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 244 | Frosthöhl: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 245 | Frosthöhl: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 246 | Frosthöhl: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 247 | Sturmspitze: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 248 | Sturmspitze: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 249 | Sturmspitze: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 250 | Eisthron: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 251 | Eisthron: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 252 | Eisthron: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 253 | Neuhafen: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 254 | Neuhafen: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 255 | Neuhafen: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 256 | Schlotheim: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 257 | Schlotheim: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 258 | Schlotheim: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 259 | Neonia: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 260 | Neonia: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 261 | Neonia: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 262 | Kupferfeld: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 263 | Kupferfeld: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 264 | Kupferfeld: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 265 | Akademia: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 266 | Akademia: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 267 | Akademia: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 268 | Dampfkessel: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 269 | Dampfkessel: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 270 | Dampfkessel: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 271 | Untergrund: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 272 | Untergrund: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 273 | Untergrund: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 274 | Gartenring: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 275 | Gartenring: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 276 | Gartenring: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 277 | Himmelsturm: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 278 | Himmelsturm: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 279 | Himmelsturm: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 280 | Weltenthron: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 281 | Weltenthron: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 282 | Weltenthron: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 283 | Einrichtung Forschungslabor existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 284 | Einrichtung Arena existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 285 | Einrichtung Wettbewerbshalle existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 286 | Einrichtung Hotel existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 287 | Einrichtung Hafen existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 288 | Einrichtung Bahnhof existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 289 | Einrichtung Museum existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 290 | Einrichtung Bibliothek existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 291 | Einrichtung Trainingszentrum existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 292 | Einrichtung Zuchtstation existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 293 | Einrichtung Kampfarena existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 294 | Einrichtung Markthalle existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 295 | Einrichtung Spezialgeschäft existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |

## Routen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 296 | Route 1 · Kornpfad (r1r1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 297 | Route 2 · Waldweg (r1r2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 298 | Route 3 · Heuwiesen (r1r3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 299 | Route 4 · Felsgrat (r1r4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 300 | Route 5 · Küstenweg (r1r5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 301 | Route 6 · Heuwiesen (r1r6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 302 | Route 7 · Schilfweg (r1r7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 303 | Route 8 · Gebirgspass (r1r8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 304 | Route 9 · Farnpfad (r1r9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 305 | Route 10 · Felsgrat (r1x0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 306 | Route 11 · Blumenweg (r1x1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 307 | Route 13 · Küstenweg (r2r1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 308 | Route 14 · Dünensaum (r2r2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 309 | Route 15 · Kornpfad (r2r3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 310 | Route 16 · Aschepfad (r2r4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 311 | Route 17 · Nebelpfad (r2r5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 312 | Route 18 · Felsgrat (r2r6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 313 | Route 19 · Küstenweg (r2r7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 314 | Route 20 · Dünensaum (r2r8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 315 | Route 21 · Möwenstrand (r2r9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 316 | Route 22 · Küstenweg (r2x0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 317 | Route 25 · Dünenmeer (r3r1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 318 | Route 26 · Rote Straße (r3r2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 319 | Route 27 · Gebirgspass (r3r3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 320 | Route 28 · Dünenmeer (r3r4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 321 | Route 29 · Rote Straße (r3r5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 322 | Route 30 · Aschepfad (r3r6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 323 | Route 31 · Klippensteig (r3r7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 324 | Route 32 · Felsgrat (r3r8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 325 | Route 33 · Karawanenpfad (r3r9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 326 | Route 34 · Dünenmeer (r3x0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 327 | Route 35 · Rote Straße (r3x1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 328 | Route 37 · Wipfelsteig (r4r1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 329 | Route 38 · Waldweg (r4r2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 330 | Route 39 · Frostweg (r4r3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 331 | Route 40 · Firnfeld (r4r4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 332 | Route 41 · Aschepfad (r4r5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 333 | Route 42 · Frostweg (r4r6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 334 | Route 43 · Firnfeld (r4r7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 335 | Route 44 · Gebirgspass (r4r8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 336 | Route 45 · Frostweg (r4r9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 337 | Route 46 · Firnfeld (r4x0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 338 | Route 49 · Ringstraße (r5r1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 339 | Route 50 · Industrieweg (r5r2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 340 | Route 51 · Rote Straße (r5r3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 341 | Route 52 · Blumenweg (r5r4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 342 | Route 53 · Glutsteig (r5r5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 343 | Route 54 · Felsgrat (r5r6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 344 | Route 55 · Waldweg (r5r7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 345 | Route 56 · Industrieweg (r5r8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 346 | Route 57 · Felsgrat (r5r9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 347 | Route 58 · Ringstraße (r5x0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 348 | Route 59 · Farnpfad (r5x1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 349 | Route 60 · Allee (r5x2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 350 | Route 1 · Kornpfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 351 | Route 2 · Waldweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 352 | Route 3 · Heuwiesen: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 353 | Route 4 · Felsgrat: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 354 | Route 5 · Küstenweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 355 | Route 6 · Heuwiesen: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 356 | Route 7 · Schilfweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 357 | Route 8 · Gebirgspass: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 358 | Route 9 · Farnpfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 359 | Route 10 · Felsgrat: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 360 | Route 11 · Blumenweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 361 | Route 13 · Küstenweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 362 | Route 14 · Dünensaum: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 363 | Route 15 · Kornpfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 364 | Route 16 · Aschepfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 365 | Route 17 · Nebelpfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 366 | Route 18 · Felsgrat: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 367 | Route 19 · Küstenweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 368 | Route 20 · Dünensaum: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 369 | Route 21 · Möwenstrand: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 370 | Route 22 · Küstenweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 371 | Route 25 · Dünenmeer: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 372 | Route 26 · Rote Straße: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 373 | Route 27 · Gebirgspass: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 374 | Route 28 · Dünenmeer: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 375 | Route 29 · Rote Straße: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 376 | Route 30 · Aschepfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 377 | Route 31 · Klippensteig: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 378 | Route 32 · Felsgrat: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 379 | Route 33 · Karawanenpfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 380 | Route 34 · Dünenmeer: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 381 | Route 35 · Rote Straße: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 382 | Route 37 · Wipfelsteig: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 383 | Route 38 · Waldweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 384 | Route 39 · Frostweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 385 | Route 40 · Firnfeld: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 386 | Route 41 · Aschepfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 387 | Route 42 · Frostweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 388 | Route 43 · Firnfeld: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 389 | Route 44 · Gebirgspass: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 390 | Route 45 · Frostweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 391 | Route 46 · Firnfeld: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 392 | Route 49 · Ringstraße: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 393 | Route 50 · Industrieweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 394 | Route 51 · Rote Straße: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 395 | Route 52 · Blumenweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 396 | Route 53 · Glutsteig: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 397 | Route 54 · Felsgrat: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 398 | Route 55 · Waldweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 399 | Route 56 · Industrieweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 400 | Route 57 · Felsgrat: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 401 | Route 58 · Ringstraße: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 402 | Route 59 · Farnpfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 403 | Route 60 · Allee: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |

## Höhlen, Tiefen und Geheimgebiete

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 404 | Birkenstollen (r1h1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 405 | Rotfelsmine Eingang (r1h2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 406 | Rotfelsmine U1 (r1h2b1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 407 | Stilles Archiv Eingang (r1v): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 408 | Stilles Archiv U1 (r1vb1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 409 | Spiegelgrund (r1u): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 410 | Hain des Anfangs (r1s): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 411 | Vergessene Lichtung (r1g): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 412 | Nebelinsel (r1i): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 413 | Tropfgrotte (r2h1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 414 | Kahu-Schlot Eingang (r2h2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 415 | Kahu-Schlot U1 (r2h2b1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 416 | Versunkenes Frachtschiff Eingang (r2v): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 417 | Versunkenes Frachtschiff U1 (r2vb1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 418 | Großes Riff Eingang (r2u): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 419 | Großes Riff U1 (r2ub1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 420 | Tempel der Gezeiten (r2s): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 421 | Schmugglerbucht (r2g): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 422 | Schildkröteninsel (r2i): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 423 | Rote Klamm (r3h1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 424 | Königsgräber Eingang (r3h2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 425 | Königsgräber U1 (r3h2b1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 426 | Königsgräber U2 (r3h2b2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 427 | Bohrturm Null Eingang (r3v): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 428 | Bohrturm Null U1 (r3vb1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 429 | Verborgener Quellsee (r3u): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 430 | Kammer der Mittagssonne (r3s): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 431 | Fata-Morgana-Oase (r3g): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 432 | Schwebender Fels (r3i): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 433 | Dunkelwaldhöhle (r4h1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 434 | Gletscherlabyrinth Eingang (r4h2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 435 | Gletscherlabyrinth U1 (r4h2b1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 436 | Gletscherlabyrinth U2 (r4h2b2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 437 | Eisbrecher „Stille“ Eingang (r4v): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 438 | Eisbrecher „Stille“ U1 (r4vb1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 439 | Schwarzer Fjord (r4u): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 440 | Halle der Polarnacht (r4s): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 441 | Tal des warmen Windes (r4g): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 442 | Walinsel (r4i): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 443 | Alte U-Bahn Eingang (r5h1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 444 | Alte U-Bahn U1 (r5h1b1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 445 | Weltkern-Schacht Eingang (r5h2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 446 | Weltkern-Schacht U1 (r5h2b1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 447 | Weltkern-Schacht U2 (r5h2b2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 448 | Turm der Stille Eingang (r5v): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 449 | Turm der Stille U1 (r5vb1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 450 | Turm der Stille U2 (r5vb2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 451 | Gefluteter Bezirk (r5u): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 452 | Ur-Observatorium (r5s): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 453 | Dachgärten (r5g): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 454 | Schrottinsel (r5i): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 455 | Schwelle (r6m0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 456 | Scherbenmeer (r6m1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 457 | Umgekehrter Wald (r6m2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 458 | Uhrwerk der Stille (r6m3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 459 | Herz des Nichts (r6m4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 460 | Verklungene Stadt · Tor (r6v): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 461 | Verklungene Stadt · Chorhallen (r6vb1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 462 | Verklungene Stadt · Resonator (r6vb2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |

## Kreaturen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 463 | Über 1.000 eigenständige Kreaturen | ✅ Erfolgreich getestet | Datenprüfung |
| 464 | Jede Kreatur hat: eindeutiger Name | ✅ Erfolgreich getestet | Datenprüfung |
| 465 | Jede Kreatur hat: Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 466 | Jede Kreatur hat: Hintergrundgeschichte | ✅ Erfolgreich getestet | Datenprüfung |
| 467 | Jede Kreatur hat: Größe und Gewicht | ✅ Erfolgreich getestet | Datenprüfung |
| 468 | Jede Kreatur hat: sechs Basiswerte | ✅ Erfolgreich getestet | Datenprüfung |
| 469 | Jede Kreatur hat: Fähigkeiten einschließlich einer verborgenen | ✅ Erfolgreich getestet | Datenprüfung |
| 470 | Jede Kreatur hat: Attackenliste | ✅ Erfolgreich getestet | Datenprüfung |
| 471 | Jede Kreatur hat: Fundort oder Erhalt im Spiel | ✅ Erfolgreich getestet | Datenprüfung |
| 472 | Jede Kreatur hat: Zuchtgruppe | ✅ Erfolgreich getestet | Datenprüfung |
| 473 | Jede Kreatur hat: Fanghinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 474 | Jede Kreatur hat: Geschlechterverteilung | ✅ Erfolgreich getestet | Datenprüfung |
| 475 | Jede Kreatur hat: eigener Bauplan mit eigenem Startwert für die Grafik | ✅ Erfolgreich getestet | Datenprüfung |
| 476 | Grünmark: Seltenheitsstufe Gewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 477 | Grünmark: Seltenheitsstufe Ungewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 478 | Grünmark: Seltenheitsstufe Selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 479 | Grünmark: Seltenheitsstufe Sehr selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 480 | Korallia: Seltenheitsstufe Gewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 481 | Korallia: Seltenheitsstufe Ungewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 482 | Korallia: Seltenheitsstufe Selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 483 | Korallia: Seltenheitsstufe Sehr selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 484 | Sandrakesh: Seltenheitsstufe Gewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 485 | Sandrakesh: Seltenheitsstufe Ungewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 486 | Sandrakesh: Seltenheitsstufe Selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 487 | Sandrakesh: Seltenheitsstufe Sehr selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 488 | Nordhjelm: Seltenheitsstufe Gewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 489 | Nordhjelm: Seltenheitsstufe Ungewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 490 | Nordhjelm: Seltenheitsstufe Selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 491 | Nordhjelm: Seltenheitsstufe Sehr selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 492 | Zentralis: Seltenheitsstufe Gewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 493 | Zentralis: Seltenheitsstufe Ungewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 494 | Zentralis: Seltenheitsstufe Selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 495 | Zentralis: Seltenheitsstufe Sehr selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 496 | Mindestens 25 Lumis vom Typ Neutral | ✅ Erfolgreich getestet | Datenprüfung |
| 497 | Mindestens 25 Lumis vom Typ Glut | ✅ Erfolgreich getestet | Datenprüfung |
| 498 | Mindestens 25 Lumis vom Typ Flut | ✅ Erfolgreich getestet | Datenprüfung |
| 499 | Mindestens 25 Lumis vom Typ Flora | ✅ Erfolgreich getestet | Datenprüfung |
| 500 | Mindestens 25 Lumis vom Typ Blitz | ✅ Erfolgreich getestet | Datenprüfung |
| 501 | Mindestens 25 Lumis vom Typ Frost | ✅ Erfolgreich getestet | Datenprüfung |
| 502 | Mindestens 25 Lumis vom Typ Kraft | ✅ Erfolgreich getestet | Datenprüfung |
| 503 | Mindestens 25 Lumis vom Typ Gift | ✅ Erfolgreich getestet | Datenprüfung |
| 504 | Mindestens 25 Lumis vom Typ Erde | ✅ Erfolgreich getestet | Datenprüfung |
| 505 | Mindestens 25 Lumis vom Typ Wind | ✅ Erfolgreich getestet | Datenprüfung |
| 506 | Mindestens 25 Lumis vom Typ Psyche | ✅ Erfolgreich getestet | Datenprüfung |
| 507 | Mindestens 25 Lumis vom Typ Chitin | ✅ Erfolgreich getestet | Datenprüfung |
| 508 | Mindestens 25 Lumis vom Typ Fels | ✅ Erfolgreich getestet | Datenprüfung |
| 509 | Mindestens 25 Lumis vom Typ Spuk | ✅ Erfolgreich getestet | Datenprüfung |
| 510 | Mindestens 25 Lumis vom Typ Drache | ✅ Erfolgreich getestet | Datenprüfung |
| 511 | Mindestens 25 Lumis vom Typ Schatten | ✅ Erfolgreich getestet | Datenprüfung |
| 512 | Mindestens 25 Lumis vom Typ Metall | ✅ Erfolgreich getestet | Datenprüfung |
| 513 | Mindestens 25 Lumis vom Typ Licht | ✅ Erfolgreich getestet | Datenprüfung |

## Typen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 514 | Neutral: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 515 | Neutral: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 516 | Glut: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 517 | Glut: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 518 | Flut: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 519 | Flut: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 520 | Flora: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 521 | Flora: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 522 | Blitz: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 523 | Blitz: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 524 | Frost: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 525 | Frost: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 526 | Kraft: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 527 | Kraft: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 528 | Gift: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 529 | Gift: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 530 | Erde: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 531 | Erde: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 532 | Wind: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 533 | Wind: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 534 | Psyche: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 535 | Psyche: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 536 | Chitin: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 537 | Chitin: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 538 | Fels: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 539 | Fels: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 540 | Spuk: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 541 | Spuk: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 542 | Drache: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 543 | Drache: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 544 | Schatten: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 545 | Schatten: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 546 | Metall: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 547 | Metall: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 548 | Licht: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 549 | Licht: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 550 | Immunitäten vorhanden | ✅ Erfolgreich getestet | Datenprüfung |

## Attacken

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 551 | Neutral: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 552 | Neutral: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 553 | Neutral: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 554 | Neutral: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 555 | Glut: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 556 | Glut: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 557 | Glut: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 558 | Glut: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 559 | Flut: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 560 | Flut: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 561 | Flut: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 562 | Flut: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 563 | Flora: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 564 | Flora: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 565 | Flora: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 566 | Flora: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 567 | Blitz: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 568 | Blitz: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 569 | Blitz: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 570 | Blitz: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 571 | Frost: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 572 | Frost: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 573 | Frost: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 574 | Frost: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 575 | Kraft: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 576 | Kraft: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 577 | Kraft: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 578 | Kraft: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 579 | Gift: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 580 | Gift: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 581 | Gift: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 582 | Gift: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 583 | Erde: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 584 | Erde: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 585 | Erde: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 586 | Erde: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 587 | Wind: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 588 | Wind: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 589 | Wind: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 590 | Wind: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 591 | Psyche: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 592 | Psyche: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 593 | Psyche: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 594 | Psyche: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 595 | Chitin: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 596 | Chitin: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 597 | Chitin: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 598 | Chitin: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 599 | Fels: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 600 | Fels: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 601 | Fels: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 602 | Fels: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 603 | Spuk: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 604 | Spuk: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 605 | Spuk: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 606 | Spuk: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 607 | Drache: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 608 | Drache: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 609 | Drache: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 610 | Drache: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 611 | Schatten: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 612 | Schatten: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 613 | Schatten: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 614 | Schatten: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 615 | Metall: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 616 | Metall: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 617 | Metall: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 618 | Metall: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 619 | Licht: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 620 | Licht: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 621 | Licht: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 622 | Licht: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 623 | Mechanik Mehrfachtreffer vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 624 | Mechanik Flächeneffekt vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 625 | Mechanik Priorität vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 626 | Mechanik Rückstoß vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 627 | Mechanik Heilung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 628 | Mechanik Wetteränderung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 629 | Mechanik Terrainänderung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 630 | Mechanik Statusveränderung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 631 | Mechanik Eigene Werteveränderung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 632 | Mechanik Gegnerische Werteveränderung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 633 | Mechanik Schutz vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 634 | Mechanik Lebensentzug vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 635 | Mechanik Aufladen vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 636 | Mechanik Angriff mit Wechsel vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 637 | Mechanik Verwirrung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 638 | Mechanik Fallen vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 639 | Mechanik Schilde vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 640 | Mechanik Egelsamen vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |

## Fähigkeiten

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 641 | Neutral: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 642 | Glut: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 643 | Flut: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 644 | Flora: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 645 | Blitz: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 646 | Frost: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 647 | Kraft: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 648 | Gift: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 649 | Erde: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 650 | Wind: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 651 | Psyche: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 652 | Chitin: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 653 | Fels: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 654 | Spuk: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 655 | Drache: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 656 | Schatten: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 657 | Metall: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 658 | Licht: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 659 | Fähigkeit „Urinstinkt“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 660 | Fähigkeit „Letzte Glut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 661 | Fähigkeit „Strömung“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 662 | Fähigkeit „Wildwuchs“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 663 | Fähigkeit „Überladung“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 664 | Fähigkeit „Eiseskälte“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 665 | Fähigkeit „Kampfgeist“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 666 | Fähigkeit „Giftdrüse“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 667 | Fähigkeit „Erdverbunden“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 668 | Fähigkeit „Aufwind“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 669 | Fähigkeit „Geistesfunke“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 670 | Fähigkeit „Schwarmtrieb“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 671 | Fähigkeit „Felsherz“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 672 | Fähigkeit „Seelenrest“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 673 | Fähigkeit „Drachenblut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 674 | Fähigkeit „Nachtseele“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 675 | Fähigkeit „Hitzestau“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 676 | Fähigkeit „Morgenstern“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 677 | Fähigkeit „Glutfänger“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 678 | Fähigkeit „Schwammhaut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 679 | Fähigkeit „Pflanzenfresser“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 680 | Fähigkeit „Erdungskabel“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 681 | Fähigkeit „Winterfell“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 682 | Fähigkeit „Federkörper“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 683 | Fähigkeit „Giftmagen“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 684 | Fähigkeit „Schwebeflug“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 685 | Fähigkeit „Windreiter“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 686 | Fähigkeit „Reines Herz“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 687 | Fähigkeit „Prismenhaut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 688 | Fähigkeit „Rostfraß“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 689 | Fähigkeit „Sonnenkind“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 690 | Fähigkeit „Regenmacher“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 691 | Fähigkeit „Schneeherz“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 692 | Fähigkeit „Sandatem“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 693 | Fähigkeit „Gewitterseele“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 694 | Fähigkeit „Sternenrufer“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 695 | Fähigkeit „Chlorolauf“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 696 | Fähigkeit „Flossenlauf“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 697 | Fähigkeit „Sandlauf“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 698 | Fähigkeit „Schneelauf“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 699 | Fähigkeit „Regentau“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 700 | Fähigkeit „Eisbad“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 701 | Fähigkeit „Nebelgestalt“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 702 | Fähigkeit „Stromquelle“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 703 | Fähigkeit „Blütenpfad“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 704 | Fähigkeit „Traumweber“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 705 | Fähigkeit „Geistertor“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 706 | Fähigkeit „Bedrohung“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 707 | Fähigkeit „Starrer Blick“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 708 | Fähigkeit „Kaltstart“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 709 | Fähigkeit „Glutkörper“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 710 | Fähigkeit „Statikfell“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 711 | Fähigkeit „Giftstacheln“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 712 | Fähigkeit „Sporenhaut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 713 | Fähigkeit „Dornenkleid“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 714 | Fähigkeit „Wachgeist“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 715 | Fähigkeit „Reinblut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 716 | Fähigkeit „Geschmeidig“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 717 | Fähigkeit „Dickfell“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 718 | Fähigkeit „Gelassenheit“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 719 | Fähigkeit „Panzerung“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 720 | Fähigkeit „Scharfblick“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 721 | Fähigkeit „Zähigkeit“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 722 | Fähigkeit „Typmeister“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 723 | Fähigkeit „Feinschliff“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 724 | Fähigkeit „Schuppenwall“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 725 | Fähigkeit „Steinschädel“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 726 | Fähigkeit „Anlauf“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 727 | Fähigkeit „Siegesrausch“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 728 | Fähigkeit „Seelenrausch“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 729 | Fähigkeit „Trotz“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 730 | Fähigkeit „Klarkörper“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 731 | Fähigkeit „Trommler“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 732 | Fähigkeit „Glücksgriff“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 733 | Fähigkeit „Leidenschaft“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 734 | Fähigkeit „Erneuerung“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 735 | Fähigkeit „Wellenbrecher“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 736 | Fähigkeit „Durchblick“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 737 | Fähigkeit „Teamgeist“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 738 | Fähigkeit „Heilaura“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 739 | Fähigkeit „Reinigung“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 740 | Fähigkeit „Spiegelhaut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 741 | Fähigkeit „Spürnase“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 742 | Fähigkeit „Lockruf“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 743 | Fähigkeit „Lehrmeister“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 744 | Fähigkeit „Unbeirrt“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 745 | Fähigkeit „Fluchtwind“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 746 | Fähigkeit „Schelmenstreich“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 747 | Fähigkeit „Urkraft“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 748 | Fähigkeit „Bollwerk“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |

## Entwicklungen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 749 | Entwicklungsart Levelaufstieg kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 750 | Entwicklungsart Entwicklungssteine kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 751 | Entwicklungsart Freundschaft kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 752 | Entwicklungsart Tausch kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 753 | Entwicklungsart Tagsüber kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 754 | Entwicklungsart Nachts kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 755 | Entwicklungsart Wetter kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 756 | Entwicklungsart Bestimmte Orte kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 757 | Entwicklungsart Getragener Gegenstand kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 758 | Entwicklungsart Bestimmte Attacke kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 759 | Entwicklungsart Geschlecht kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 760 | Entwicklungsart Regionale Entwicklung kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 761 | Entwicklungsart Geheime Entwicklung kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 762 | Verzweigte Entwicklungen | ✅ Erfolgreich getestet | Datenprüfung |
| 763 | Über 400 Entwicklungsfamilien | ✅ Erfolgreich getestet | Datenprüfung |
| 764 | Dreistufige Ketten vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 765 | Entwicklung bestätigen | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 766 | Entwicklung abbrechen | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |

## Formen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 767 | Resonanzform (zeitweilige Verwandlung) vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 768 | Regionalform vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 769 | Alternative Form vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 770 | Elementform vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 771 | Zeitform vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 772 | Wetterform vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 773 | Bossform vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 774 | Regionalformen in Grünmark | ✅ Erfolgreich getestet | Datenprüfung |
| 775 | Regionalformen in Korallia | ✅ Erfolgreich getestet | Datenprüfung |
| 776 | Regionalformen in Sandrakesh | ✅ Erfolgreich getestet | Datenprüfung |
| 777 | Regionalformen in Nordhjelm | ✅ Erfolgreich getestet | Datenprüfung |
| 778 | Regionalformen in Zentralis | ✅ Erfolgreich getestet | Datenprüfung |
| 779 | Schillernde Varianten entstehen | ✅ Erfolgreich getestet | Datenprüfung |

## Legendäre Lumis

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 780 | Ursylvan: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 781 | Ursylvan: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 782 | Moorgrimm: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 783 | Moorgrimm: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 784 | Sturmfalkar: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 785 | Sturmfalkar: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 786 | Glocknair: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 787 | Glocknair: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 788 | Maremora: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 789 | Maremora: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 790 | Kahurion: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 791 | Kahurion: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 792 | Tifunax: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 793 | Tifunax: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 794 | Perlantha: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 795 | Perlantha: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 796 | Solkhamon: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 797 | Solkhamon: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 798 | Anubaris: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 799 | Anubaris: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 800 | Dünenwyrm: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 801 | Dünenwyrm: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 802 | Djinnara: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 803 | Djinnara: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 804 | Fimbuldrak: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 805 | Fimbuldrak: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 806 | Nornavelle: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 807 | Nornavelle: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 808 | Jorgrund: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 809 | Jorgrund: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 810 | Fenrakel: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 811 | Fenrakel: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 812 | Zentraxis: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 813 | Zentraxis: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 814 | Voltarion: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 815 | Voltarion: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 816 | Kernmagnar: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 817 | Kernmagnar: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 818 | Smogbert: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 819 | Smogbert: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 820 | Aurelion: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 821 | Aurelion: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 822 | Nihilith: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 823 | Nihilith: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 824 | Chronaris: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 825 | Chronaris: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 826 | Mimoselle: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 827 | Mimoselle: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 828 | Traumtaps: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 829 | Traumtaps: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 830 | Korallux: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 831 | Korallux: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 832 | Scherbengeist: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 833 | Scherbengeist: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 834 | Umkehrix: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 835 | Umkehrix: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 836 | Sekundus: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 837 | Sekundus: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 838 | Primaro: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 839 | Primaro: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 840 | Ursylvan: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 841 | Ursylvan: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 842 | Moorgrimm: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 843 | Moorgrimm: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 844 | Sturmfalkar: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 845 | Sturmfalkar: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 846 | Glocknair: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 847 | Glocknair: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 848 | Maremora: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 849 | Maremora: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 850 | Kahurion: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 851 | Kahurion: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 852 | Tifunax: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 853 | Tifunax: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 854 | Perlantha: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 855 | Perlantha: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 856 | Solkhamon: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 857 | Solkhamon: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 858 | Anubaris: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 859 | Anubaris: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 860 | Dünenwyrm: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 861 | Dünenwyrm: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 862 | Djinnara: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 863 | Djinnara: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 864 | Fimbuldrak: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 865 | Fimbuldrak: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 866 | Nornavelle: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 867 | Nornavelle: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 868 | Jorgrund: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 869 | Jorgrund: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 870 | Fenrakel: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 871 | Fenrakel: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 872 | Zentraxis: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 873 | Zentraxis: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 874 | Voltarion: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 875 | Voltarion: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 876 | Kernmagnar: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 877 | Kernmagnar: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 878 | Smogbert: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 879 | Smogbert: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 880 | Aurelion: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 881 | Aurelion: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 882 | Nihilith: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 883 | Nihilith: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 884 | Chronaris: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 885 | Chronaris: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 886 | Mimoselle: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 887 | Mimoselle: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 888 | Traumtaps: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 889 | Traumtaps: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 890 | Korallux: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 891 | Korallux: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 892 | Scherbengeist: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 893 | Scherbengeist: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 894 | Umkehrix: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 895 | Umkehrix: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 896 | Sekundus: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 897 | Sekundus: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 898 | Primaro: eigene Kampfphasen mit Hinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 899 | Primaro: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |

## Fangsystem

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 900 | Prisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 901 | Glanzprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 902 | Königsprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 903 | Urprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 904 | Nachtprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 905 | Morgenprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 906 | Tauchprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 907 | Netzprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 908 | Eilprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 909 | Geduldsprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 910 | Sammlerprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 911 | Nestprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 912 | Wetterprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 913 | Schwerprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 914 | Traumprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 915 | Freundschaftsprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 916 | Heilprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 917 | Grünmark-Prisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 918 | Korallia-Prisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 919 | Sandrakesh-Prisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 920 | Nordhjelm-Prisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 921 | Zentralis-Prisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 922 | Legendenprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 923 | Fang über die Oberfläche landet in der Sammlung | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |

## Inventar

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 924 | Kategorie „fang“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 925 | Kategorie „heil“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 926 | Kategorie „entwicklung“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 927 | Kategorie „schluessel“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 928 | Kategorie „kampf“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 929 | Kategorie „zucht“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 930 | Kategorie „spezial“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 931 | Kategorie „reise“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 932 | Kategorie „sammel“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 933 | Kategorie „schatz“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 934 | Kategorie „lehre“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 935 | Über 200 Gegenstände | ✅ Erfolgreich getestet | Datenprüfung |

## Wirtschaft

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 936 | Grünmark: eigenes Warenangebot | ✅ Erfolgreich getestet | Datenprüfung |
| 937 | Grünmark: Preise liegen in fairen Grenzen | ✅ Erfolgreich getestet | Datenprüfung |
| 938 | Korallia: eigenes Warenangebot | ✅ Erfolgreich getestet | Datenprüfung |
| 939 | Korallia: Preise liegen in fairen Grenzen | ✅ Erfolgreich getestet | Datenprüfung |
| 940 | Sandrakesh: eigenes Warenangebot | ✅ Erfolgreich getestet | Datenprüfung |
| 941 | Sandrakesh: Preise liegen in fairen Grenzen | ✅ Erfolgreich getestet | Datenprüfung |
| 942 | Nordhjelm: eigenes Warenangebot | ✅ Erfolgreich getestet | Datenprüfung |
| 943 | Nordhjelm: Preise liegen in fairen Grenzen | ✅ Erfolgreich getestet | Datenprüfung |
| 944 | Zentralis: eigenes Warenangebot | ✅ Erfolgreich getestet | Datenprüfung |
| 945 | Zentralis: Preise liegen in fairen Grenzen | ✅ Erfolgreich getestet | Datenprüfung |
| 946 | Kaufen und Verkaufen bucht Geld, Ware und Verlauf | ✅ Erfolgreich getestet | Regeltest |
| 947 | Schlüsselgegenstände sind unverkäuflich | ✅ Erfolgreich getestet | Datenprüfung |

## Trainer

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 948 | Trainerklasse „Knirps“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 949 | Trainerklasse „Göre“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 950 | Trainerklasse „Käfersammler“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 951 | Trainerklasse „Wanderer“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 952 | Trainerklasse „Fischer“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 953 | Trainerklasse „Forscherin“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 954 | Trainerklasse „Schwimmerin“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 955 | Trainerklasse „Rangerin“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 956 | Trainerklasse „Kampfkünstler“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 957 | Trainerklasse „Vogelfreund“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 958 | Trainerklasse „Medium“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 959 | Trainerklasse „Mechaniker“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 960 | Trainerklasse „Gärtnerin“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 961 | Trainerklasse „Gentleman“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 962 | Trainerklasse „Drachenbändiger“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 963 | Trainerklasse „Eiskunstläuferin“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 964 | Trainerklasse „Nomade“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 965 | Trainerklasse „Ass-Trainerin“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 966 | Trainerklasse „Veteran“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 967 | Trainerklasse „Zwillinge“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 968 | Trainerklasse „Punk“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 969 | Trainerklasse „Ruinenforscher“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 970 | Trainerklasse „Agent der Stille“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 971 | Trainerklasse „Vorstand der Stille“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |

## Arenen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 972 | Grünmark, 1. Orden: Mirabell mit Team vom Typ Flora | ✅ Erfolgreich getestet | Datenprüfung |
| 973 | Grünmark, Blattorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 974 | Grünmark, 2. Orden: Kuno mit Team vom Typ Chitin | ✅ Erfolgreich getestet | Datenprüfung |
| 975 | Grünmark, Waldorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 976 | Grünmark, 3. Orden: Glorina mit Team vom Typ Neutral | ✅ Erfolgreich getestet | Datenprüfung |
| 977 | Grünmark, Glockenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 978 | Grünmark, 4. Orden: Bertold mit Team vom Typ Fels | ✅ Erfolgreich getestet | Datenprüfung |
| 979 | Grünmark, Rotfelsorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 980 | Grünmark, 5. Orden: Undine mit Team vom Typ Flut | ✅ Erfolgreich getestet | Datenprüfung |
| 981 | Grünmark, Spiegelorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 982 | Grünmark, 6. Orden: Falk mit Team vom Typ Wind | ✅ Erfolgreich getestet | Datenprüfung |
| 983 | Grünmark, Schwingenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 984 | Grünmark, 7. Orden: Morwen mit Team vom Typ Gift | ✅ Erfolgreich getestet | Datenprüfung |
| 985 | Grünmark, Moororden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 986 | Grünmark, 8. Orden: Hagen mit Team vom Typ Kraft | ✅ Erfolgreich getestet | Datenprüfung |
| 987 | Grünmark, Wehrorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 988 | Korallia, 1. Orden: Kailani mit Team vom Typ Flut | ✅ Erfolgreich getestet | Datenprüfung |
| 989 | Korallia, Wellenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 990 | Korallia, 2. Orden: Tamo mit Team vom Typ Chitin | ✅ Erfolgreich getestet | Datenprüfung |
| 991 | Korallia, Perlenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 992 | Korallia, 3. Orden: Rosalinda mit Team vom Typ Licht | ✅ Erfolgreich getestet | Datenprüfung |
| 993 | Korallia, Blütenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 994 | Korallia, 4. Orden: Dr. Nereus mit Team vom Typ Blitz | ✅ Erfolgreich getestet | Datenprüfung |
| 995 | Korallia, Pulsorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 996 | Korallia, 5. Orden: Pele-Ana mit Team vom Typ Glut | ✅ Erfolgreich getestet | Datenprüfung |
| 997 | Korallia, Kraterorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 998 | Korallia, 6. Orden: Bayou mit Team vom Typ Gift | ✅ Erfolgreich getestet | Datenprüfung |
| 999 | Korallia, Mangrovenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1000 | Korallia, 7. Orden: Skylla mit Team vom Typ Wind | ✅ Erfolgreich getestet | Datenprüfung |
| 1001 | Korallia, Sturmorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1002 | Korallia, 8. Orden: König Nautilus mit Team vom Typ Drache | ✅ Erfolgreich getestet | Datenprüfung |
| 1003 | Korallia, Tiefenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1004 | Sandrakesh, 1. Orden: Nuri mit Team vom Typ Erde | ✅ Erfolgreich getestet | Datenprüfung |
| 1005 | Sandrakesh, Dünenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1006 | Sandrakesh, 2. Orden: Schahira mit Team vom Typ Schatten | ✅ Erfolgreich getestet | Datenprüfung |
| 1007 | Sandrakesh, Schleierorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1008 | Sandrakesh, 3. Orden: Goldhand mit Team vom Typ Metall | ✅ Erfolgreich getestet | Datenprüfung |
| 1009 | Sandrakesh, Basarorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1010 | Sandrakesh, 4. Orden: Lehmmutter Tara mit Team vom Typ Fels | ✅ Erfolgreich getestet | Datenprüfung |
| 1011 | Sandrakesh, Tonorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1012 | Sandrakesh, 5. Orden: Prof. Osir mit Team vom Typ Psyche | ✅ Erfolgreich getestet | Datenprüfung |
| 1013 | Sandrakesh, Kartuschenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1014 | Sandrakesh, 6. Orden: Grub mit Team vom Typ Kraft | ✅ Erfolgreich getestet | Datenprüfung |
| 1015 | Sandrakesh, Tiefenorden der Feste: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1016 | Sandrakesh, 7. Orden: Vitra mit Team vom Typ Glut | ✅ Erfolgreich getestet | Datenprüfung |
| 1017 | Sandrakesh, Glasorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1018 | Sandrakesh, 8. Orden: Astra mit Team vom Typ Licht | ✅ Erfolgreich getestet | Datenprüfung |
| 1019 | Sandrakesh, Sternenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1020 | Nordhjelm, 1. Orden: Sigrun mit Team vom Typ Flut | ✅ Erfolgreich getestet | Datenprüfung |
| 1021 | Nordhjelm, Fjordorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1022 | Nordhjelm, 2. Orden: Ulf mit Team vom Typ Schatten | ✅ Erfolgreich getestet | Datenprüfung |
| 1023 | Nordhjelm, Wolfsorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1024 | Nordhjelm, 3. Orden: Runa mit Team vom Typ Psyche | ✅ Erfolgreich getestet | Datenprüfung |
| 1025 | Nordhjelm, Runenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1026 | Nordhjelm, 4. Orden: Prinz Isbrand mit Team vom Typ Frost | ✅ Erfolgreich getestet | Datenprüfung |
| 1027 | Nordhjelm, Eisorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1028 | Nordhjelm, 5. Orden: Yeti-Greta mit Team vom Typ Fels | ✅ Erfolgreich getestet | Datenprüfung |
| 1029 | Nordhjelm, Gletscherorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1030 | Nordhjelm, 6. Orden: Saunameister Odd mit Team vom Typ Glut | ✅ Erfolgreich getestet | Datenprüfung |
| 1031 | Nordhjelm, Dampforden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1032 | Nordhjelm, 7. Orden: Dr. Aurora mit Team vom Typ Blitz | ✅ Erfolgreich getestet | Datenprüfung |
| 1033 | Nordhjelm, Nordlichtorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1034 | Nordhjelm, 8. Orden: Kristalla mit Team vom Typ Metall | ✅ Erfolgreich getestet | Datenprüfung |
| 1035 | Nordhjelm, Kristallorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1036 | Zentralis, 1. Orden: Rosti mit Team vom Typ Metall | ✅ Erfolgreich getestet | Datenprüfung |
| 1037 | Zentralis, Schmiedeorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1038 | Zentralis, 2. Orden: DJ Volta mit Team vom Typ Blitz | ✅ Erfolgreich getestet | Datenprüfung |
| 1039 | Zentralis, Neonorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1040 | Zentralis, 3. Orden: Haldenhans mit Team vom Typ Gift | ✅ Erfolgreich getestet | Datenprüfung |
| 1041 | Zentralis, Haldenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1042 | Zentralis, 4. Orden: Rektorin Weiß mit Team vom Typ Psyche | ✅ Erfolgreich getestet | Datenprüfung |
| 1043 | Zentralis, Diplomorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1044 | Zentralis, 5. Orden: Boiler-Bob mit Team vom Typ Glut | ✅ Erfolgreich getestet | Datenprüfung |
| 1045 | Zentralis, Kesselorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1046 | Zentralis, 6. Orden: Ratte mit Team vom Typ Schatten | ✅ Erfolgreich getestet | Datenprüfung |
| 1047 | Zentralis, Schattenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1048 | Zentralis, 7. Orden: Architektin Linde mit Team vom Typ Flora | ✅ Erfolgreich getestet | Datenprüfung |
| 1049 | Zentralis, Gartenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 1050 | Zentralis, 8. Orden: Ikarus mit Team vom Typ Wind | ✅ Erfolgreich getestet | Datenprüfung |
| 1051 | Zentralis, Wolkenorden: Arena mit zwei Rätseln begehbar | ✅ Erfolgreich getestet | Datenprüfung |

## Liga

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1052 | Grünmark: Top Vier Platz 1 (Wurzel-Oda) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1053 | Grünmark: Top Vier Platz 2 (Ritter Emmerich) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1054 | Grünmark: Top Vier Platz 3 (Irrlicht-Ina) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1055 | Grünmark: Top Vier Platz 4 (Meister Albrecht) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1056 | Grünmark: Champion Leonore besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1057 | Korallia: Top Vier Platz 1 (Lotsin Mara) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1058 | Korallia: Top Vier Platz 2 (Tiki) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1059 | Korallia: Top Vier Platz 3 (Feuertänzer Rafa) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1060 | Korallia: Top Vier Platz 4 (Orchidea) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1061 | Korallia: Champion Käpt’n Moa besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1062 | Sandrakesh: Top Vier Platz 1 (Skarabos) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1063 | Sandrakesh: Top Vier Platz 2 (Wesirin Leila) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1064 | Sandrakesh: Top Vier Platz 3 (Sandkönig Khem) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1065 | Sandrakesh: Top Vier Platz 4 (Fata) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1066 | Sandrakesh: Champion Sultana Zahra besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1067 | Nordhjelm: Top Vier Platz 1 (Skalde Bragi) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1068 | Nordhjelm: Top Vier Platz 2 (Frostmutter) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1069 | Nordhjelm: Top Vier Platz 3 (Jarl Thorgrim) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1070 | Nordhjelm: Top Vier Platz 4 (Völva Ylva) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1071 | Nordhjelm: Champion Eiskönig Halvar besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1072 | Zentralis: Top Vier Platz 1 (KI-Meister Null-Eins) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1073 | Zentralis: Top Vier Platz 2 (Diva Celeste) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1074 | Zentralis: Top Vier Platz 3 (General Stern) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1075 | Zentralis: Top Vier Platz 4 (Nyx) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1076 | Zentralis: Champion Ferdinand besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1077 | Ranglisten gegen andere Menschen | ⬜ Noch offen | Einzelspieler: Ranglisten laufen gegen Computerfiguren |

## Arenaleitungen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1078 | Mirabell: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1079 | Mirabell: Kampfregel „Gießzeit“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1080 | Mirabell: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1081 | Mirabell: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1082 | Kuno: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1083 | Kuno: Kampfregel „Summender Wald“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1084 | Kuno: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1085 | Kuno: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1086 | Glorina: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1087 | Glorina: Kampfregel „Glockenschlag“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1088 | Glorina: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1089 | Glorina: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1090 | Bertold: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1091 | Bertold: Kampfregel „Unter Tage“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1092 | Bertold: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1093 | Bertold: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1094 | Undine: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1095 | Undine: Kampfregel „Seeregen“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1096 | Undine: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1097 | Undine: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1098 | Falk: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1099 | Falk: Kampfregel „Aufwind“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1100 | Falk: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1101 | Falk: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1102 | Morwen: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1103 | Morwen: Kampfregel „Moornebel“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1104 | Morwen: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1105 | Morwen: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1106 | Hagen: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1107 | Hagen: Kampfregel „Letzte Wehr“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1108 | Hagen: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1109 | Hagen: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1110 | Kailani: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1111 | Kailani: Kampfregel „Brandung“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1112 | Kailani: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1113 | Kailani: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1114 | Tamo: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1115 | Tamo: Kampfregel „Harte Schale“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1116 | Tamo: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1117 | Tamo: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1118 | Rosalinda: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1119 | Rosalinda: Kampfregel „Blütenlicht“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1120 | Rosalinda: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1121 | Rosalinda: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1122 | Dr. Nereus: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1123 | Dr. Nereus: Kampfregel „Leitendes Wasser“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1124 | Dr. Nereus: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1125 | Dr. Nereus: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1126 | Pele-Ana: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1127 | Pele-Ana: Kampfregel „Kraterhitze“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1128 | Pele-Ana: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1129 | Pele-Ana: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1130 | Bayou: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1131 | Bayou: Kampfregel „Träges Wasser“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1132 | Bayou: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1133 | Bayou: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1134 | Skylla: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1135 | Skylla: Kampfregel „Sturmauge“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1136 | Skylla: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1137 | Skylla: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1138 | König Nautilus: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1139 | König Nautilus: Kampfregel „Tiefendruck“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1140 | König Nautilus: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1141 | König Nautilus: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1142 | Nuri: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1143 | Nuri: Kampfregel „Treibsand“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1144 | Nuri: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1145 | Nuri: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1146 | Schahira: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1147 | Schahira: Kampfregel „Hinter dem Schleier“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1148 | Schahira: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1149 | Schahira: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1150 | Goldhand: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1151 | Goldhand: Kampfregel „Feilschen“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1152 | Goldhand: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1153 | Goldhand: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1154 | Lehmmutter Tara: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1155 | Lehmmutter Tara: Kampfregel „Gebrannter Ton“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1156 | Lehmmutter Tara: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1157 | Lehmmutter Tara: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1158 | Prof. Osir: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1159 | Prof. Osir: Kampfregel „Königstraum“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1160 | Prof. Osir: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1161 | Prof. Osir: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1162 | Grub: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1163 | Grub: Kampfregel „Kein Entkommen“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1164 | Grub: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1165 | Grub: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1166 | Vitra: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1167 | Vitra: Kampfregel „Glasofen“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1168 | Vitra: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1169 | Vitra: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1170 | Astra: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1171 | Astra: Kampfregel „Sternenzelt“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1172 | Astra: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1173 | Astra: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1174 | Sigrun: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1175 | Sigrun: Kampfregel „Rudertakt“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1176 | Sigrun: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1177 | Sigrun: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1178 | Ulf: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1179 | Ulf: Kampfregel „Rudeljagd“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1180 | Ulf: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1181 | Ulf: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1182 | Runa: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1183 | Runa: Kampfregel „Geworfene Runen“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1184 | Runa: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1185 | Runa: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1186 | Prinz Isbrand: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1187 | Prinz Isbrand: Kampfregel „Ewiges Eis“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1188 | Prinz Isbrand: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1189 | Prinz Isbrand: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1190 | Yeti-Greta: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1191 | Yeti-Greta: Kampfregel „Lawinengefahr“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1192 | Yeti-Greta: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1193 | Yeti-Greta: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1194 | Saunameister Odd: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1195 | Saunameister Odd: Kampfregel „Dritter Aufguss“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1196 | Saunameister Odd: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1197 | Saunameister Odd: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1198 | Dr. Aurora: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1199 | Dr. Aurora: Kampfregel „Magnetsturm“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1200 | Dr. Aurora: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1201 | Dr. Aurora: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1202 | Kristalla: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1203 | Kristalla: Kampfregel „Ein einziger Riss“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1204 | Kristalla: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1205 | Kristalla: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1206 | Rosti: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1207 | Rosti: Kampfregel „Schmiedehitze“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1208 | Rosti: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1209 | Rosti: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1210 | DJ Volta: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1211 | DJ Volta: Kampfregel „Bass-Welle“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1212 | DJ Volta: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1213 | DJ Volta: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1214 | Haldenhans: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1215 | Haldenhans: Kampfregel „Altlasten“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1216 | Haldenhans: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1217 | Haldenhans: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1218 | Rektorin Weiß: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1219 | Rektorin Weiß: Kampfregel „Prüfungsordnung“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1220 | Rektorin Weiß: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1221 | Rektorin Weiß: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1222 | Boiler-Bob: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1223 | Boiler-Bob: Kampfregel „Überdruck“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1224 | Boiler-Bob: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1225 | Boiler-Bob: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1226 | Ratte: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1227 | Ratte: Kampfregel „Regeln von unten“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1228 | Ratte: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1229 | Ratte: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1230 | Architektin Linde: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1231 | Architektin Linde: Kampfregel „Wuchernde Gärten“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1232 | Architektin Linde: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1233 | Architektin Linde: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1234 | Ikarus: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1235 | Ikarus: Kampfregel „Über den Wolken“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1236 | Ikarus: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1237 | Ikarus: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |

## Top Vier

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1238 | Wurzel-Oda: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1239 | Wurzel-Oda: Kampfregel „Tausend Jahresringe“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1240 | Wurzel-Oda: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1241 | Wurzel-Oda: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1242 | Ritter Emmerich: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1243 | Ritter Emmerich: Kampfregel „Ritterliches Duell“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1244 | Ritter Emmerich: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1245 | Ritter Emmerich: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1246 | Irrlicht-Ina: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1247 | Irrlicht-Ina: Kampfregel „Irrlichter“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1248 | Irrlicht-Ina: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1249 | Irrlicht-Ina: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1250 | Meister Albrecht: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1251 | Meister Albrecht: Kampfregel „Fester Stand“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1252 | Meister Albrecht: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1253 | Meister Albrecht: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1254 | Lotsin Mara: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1255 | Lotsin Mara: Kampfregel „Klippenfahrt“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1256 | Lotsin Mara: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1257 | Lotsin Mara: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1258 | Tiki: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1259 | Tiki: Kampfregel „Ahnennacht“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1260 | Tiki: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1261 | Tiki: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1262 | Feuertänzer Rafa: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1263 | Feuertänzer Rafa: Kampfregel „Flammentanz“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1264 | Feuertänzer Rafa: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1265 | Feuertänzer Rafa: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1266 | Orchidea: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1267 | Orchidea: Kampfregel „Dornenhecke“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1268 | Orchidea: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1269 | Orchidea: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1270 | Skarabos: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1271 | Skarabos: Kampfregel „Sonnenkäfer“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1272 | Skarabos: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1273 | Skarabos: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1274 | Wesirin Leila: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1275 | Wesirin Leila: Kampfregel „Teezeremonie“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1276 | Wesirin Leila: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1277 | Wesirin Leila: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1278 | Sandkönig Khem: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1279 | Sandkönig Khem: Kampfregel „Wanderndes Reich“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1280 | Sandkönig Khem: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1281 | Sandkönig Khem: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1282 | Fata: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1283 | Fata: Kampfregel „Luftspiegelung“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1284 | Fata: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1285 | Fata: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1286 | Skalde Bragi: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1287 | Skalde Bragi: Kampfregel „Heldenlied“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1288 | Skalde Bragi: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1289 | Skalde Bragi: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1290 | Frostmutter: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1291 | Frostmutter: Kampfregel „Winterschlaf“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1292 | Frostmutter: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1293 | Frostmutter: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1294 | Jarl Thorgrim: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1295 | Jarl Thorgrim: Kampfregel „Schild an Schild“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1296 | Jarl Thorgrim: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1297 | Jarl Thorgrim: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1298 | Völva Ylva: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1299 | Völva Ylva: Kampfregel „Vorahnung“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1300 | Völva Ylva: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1301 | Völva Ylva: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1302 | KI-Meister Null-Eins: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1303 | KI-Meister Null-Eins: Kampfregel „Optimierter Ablauf“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1304 | KI-Meister Null-Eins: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1305 | KI-Meister Null-Eins: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1306 | Diva Celeste: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1307 | Diva Celeste: Kampfregel „Rampenlicht“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1308 | Diva Celeste: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1309 | Diva Celeste: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1310 | General Stern: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1311 | General Stern: Kampfregel „Manöver“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1312 | General Stern: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1313 | General Stern: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1314 | Nyx: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1315 | Nyx: Kampfregel „Letztes Licht“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1316 | Nyx: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1317 | Nyx: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |

## Champions

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1318 | Leonore: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1319 | Leonore: Kampfregel „Eichenkrone“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1320 | Leonore: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1321 | Leonore: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1322 | Käpt’n Moa: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1323 | Käpt’n Moa: Kampfregel „Achter Ozean“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1324 | Käpt’n Moa: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1325 | Käpt’n Moa: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1326 | Sultana Zahra: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1327 | Sultana Zahra: Kampfregel „Hellste Sonne“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1328 | Sultana Zahra: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1329 | Sultana Zahra: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1330 | Eiskönig Halvar: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1331 | Eiskönig Halvar: Kampfregel „Tausend Winter“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1332 | Eiskönig Halvar: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1333 | Eiskönig Halvar: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |
| 1334 | Ferdinand: Hintergrund, Wesen, Kampfstil und eigenes Aussehen | ✅ Erfolgreich getestet | Datenprüfung |
| 1335 | Ferdinand: Kampfregel „Weltenbühne“ gibt es nur hier | ✅ Erfolgreich getestet | Datenprüfung |
| 1336 | Ferdinand: Begegnung außerhalb, Entwicklung nach dem Finale, stärkerer Rückkampf | ✅ Erfolgreich getestet | Datenprüfung |
| 1337 | Ferdinand: eigenes Kampfthema | ✅ Erfolgreich getestet | Datenprüfung |

## Arenarätsel

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1338 | Birkenfurt, Raum 1: Verstecktes Schloss ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1339 | Birkenfurt, Raum 2: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1340 | Moosgrund, Raum 1: Verstecktes Schloss ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1341 | Moosgrund, Raum 2: Drei Schalter ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1342 | Glockenau, Raum 1: Frage der Typen ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1343 | Glockenau, Raum 2: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1344 | Steinbruch, Raum 1: Drei Schalter ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1345 | Steinbruch, Raum 2: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1346 | Seeblick, Raum 1: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1347 | Seeblick, Raum 2: Rutschpartie ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1348 | Fachwerk, Raum 1: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1349 | Fachwerk, Raum 2: Verstecktes Schloss ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1350 | Nebelmoor, Raum 1: Drei Schalter ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1351 | Nebelmoor, Raum 2: Rutschpartie ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1352 | Hochwacht, Raum 1: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1353 | Hochwacht, Raum 2: Verstecktes Schloss ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1354 | Muschelbucht, Raum 1: Verstecktes Schloss ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1355 | Muschelbucht, Raum 2: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1356 | Palmira, Raum 1: Lichterkette ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1357 | Palmira, Raum 2: Verstecktes Schloss ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1358 | Riffstadt, Raum 1: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1359 | Riffstadt, Raum 2: Lichterkette ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1360 | Kahuna, Raum 1: Rutschpartie ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1361 | Kahuna, Raum 2: Lichterkette ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1362 | Mangrova, Raum 1: Drei Schalter ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1363 | Mangrova, Raum 2: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1364 | Sturmkap, Raum 1: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1365 | Sturmkap, Raum 2: Drei Schalter ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1366 | Atlantea, Raum 1: Rutschpartie ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1367 | Atlantea, Raum 2: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1368 | Perlhafen, Raum 1: Lichterkette ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1369 | Perlhafen, Raum 2: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1370 | Dünenrast, Raum 1: Verstecktes Schloss ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1371 | Dünenrast, Raum 2: Rutschpartie ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1372 | Basarabad, Raum 1: Verstecktes Schloss ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1373 | Basarabad, Raum 2: Sprungfelder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1374 | Tonkrug, Raum 1: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1375 | Tonkrug, Raum 2: Lichterkette ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1376 | Ruinas, Raum 1: Drei Schalter ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1377 | Ruinas, Raum 2: Rutschpartie ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1378 | Tiefenfeste, Raum 1: Sprungfelder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1379 | Tiefenfeste, Raum 2: Rutschpartie ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1380 | Glasbrand, Raum 1: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1381 | Glasbrand, Raum 2: Frage der Typen ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1382 | Sternwarte, Raum 1: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1383 | Sternwarte, Raum 2: Drei Schalter ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1384 | Mondsenke, Raum 1: Lichterkette ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1385 | Mondsenke, Raum 2: Drei Schalter ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1386 | Kiefernwacht, Raum 1: Sprungfelder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1387 | Kiefernwacht, Raum 2: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1388 | Runenstein, Raum 1: Frage der Typen ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1389 | Runenstein, Raum 2: Verstecktes Schloss ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1390 | Schneeburg, Raum 1: Lichterkette ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1391 | Schneeburg, Raum 2: Sprungfelder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1392 | Gletschertor, Raum 1: Lichterkette ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1393 | Gletschertor, Raum 2: Rutschpartie ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1394 | Dampfgrund, Raum 1: Frage der Typen ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1395 | Dampfgrund, Raum 2: Drei Schalter ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1396 | Polarstation 7, Raum 1: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1397 | Polarstation 7, Raum 2: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1398 | Frosthöhl, Raum 1: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1399 | Frosthöhl, Raum 2: Lichterkette ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1400 | Sturmspitze, Raum 1: Frage der Typen ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1401 | Sturmspitze, Raum 2: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1402 | Schlotheim, Raum 1: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1403 | Schlotheim, Raum 2: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1404 | Neonia, Raum 1: Lichterkette ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1405 | Neonia, Raum 2: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1406 | Kupferfeld, Raum 1: Drei Schalter ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1407 | Kupferfeld, Raum 2: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1408 | Akademia, Raum 1: Sprungfelder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1409 | Akademia, Raum 2: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1410 | Dampfkessel, Raum 1: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1411 | Dampfkessel, Raum 2: Frage der Typen ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1412 | Untergrund, Raum 1: Verstecktes Schloss ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1413 | Untergrund, Raum 2: Sprungfelder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1414 | Gartenring, Raum 1: Verstecktes Schloss ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1415 | Gartenring, Raum 2: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1416 | Himmelsturm, Raum 1: Fließbänder ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |
| 1417 | Himmelsturm, Raum 2: Rechte Reihenfolge ist lösbar | ✅ Erfolgreich getestet | Rätsellöser |

## Organisationen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1418 | Die Stille: Wappen, Ziel, Führung, Standort und Mitglieder | ✅ Erfolgreich getestet | Datenprüfung |
| 1419 | Wurzelbund: Wappen, Ziel, Führung, Standort und Mitglieder | ✅ Erfolgreich getestet | Datenprüfung |
| 1420 | Gezeitenkartell: Wappen, Ziel, Führung, Standort und Mitglieder | ✅ Erfolgreich getestet | Datenprüfung |
| 1421 | Sonnenkonsortium: Wappen, Ziel, Führung, Standort und Mitglieder | ✅ Erfolgreich getestet | Datenprüfung |
| 1422 | Die Rissgänger: Wappen, Ziel, Führung, Standort und Mitglieder | ✅ Erfolgreich getestet | Datenprüfung |
| 1423 | Das Fortissimo: Wappen, Ziel, Führung, Standort und Mitglieder | ✅ Erfolgreich getestet | Datenprüfung |

## Kapitel der Organisationen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1424 | „Dornen auf dem Weg“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1425 | „Der wandernde Hain“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1426 | „Eibes Lichtung“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1427 | „Haselgrund“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1428 | „Unsere Sorte Zoll“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1429 | „Zwei Karten, ein Riss“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1430 | „Die Schmugglerbucht“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1431 | „Beute“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1432 | „Goldene Visitenkarten“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1433 | „Das Volk der Tonsetzer“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1434 | „Kraftwerk unter den Königen“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1435 | „Das letzte Solium“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1436 | „Gestern um dieselbe Zeit“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1437 | „Der Kakao des Prinzen“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1438 | „Linas Nachmittag“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1439 | „Vierzehn Uhr einundzwanzig“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1440 | „Ein sehr großer Lautsprecher“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1441 | „Rückkopplung“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1442 | „Linie 0“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1443 | „Der Brief an den Dirigenten“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1444 | „Sechs Stühle“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1445 | „Die Verklungene Stadt“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1446 | „Der falsche Ton“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1447 | „Das Konzert“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1448 | Folge: Der Wald bekam die alten Straßen zurück: mehr schillernde Lumis in Grünmark. | ✅ Erfolgreich getestet | Datenprüfung |
| 1449 | Folge: Haselgrund steht wieder: günstigere Preise in Grünmark. | ✅ Erfolgreich getestet | Datenprüfung |
| 1450 | Folge: Die Beute ging an ihre Besitzer: günstigere Preise in Korallia. | ✅ Erfolgreich getestet | Datenprüfung |
| 1451 | Folge: Die Lieder der Tonsetzer sind frei: mehr Erfahrung in Sandrakesh. | ✅ Erfolgreich getestet | Datenprüfung |
| 1452 | Folge: Das Reich vergilt deine Wahl: günstigere Preise in Sandrakesh. | ✅ Erfolgreich getestet | Datenprüfung |
| 1453 | Folge: Der Riss ist geschlossen: mehr Erfahrung in Nordhjelm. | ✅ Erfolgreich getestet | Datenprüfung |
| 1454 | Folge: Der Riss blieb offen: mehr schillernde Lumis in Nordhjelm. | ✅ Erfolgreich getestet | Datenprüfung |
| 1455 | Folge: Fulmina hört wieder zu: mehr Erfahrung in Zentralis. | ✅ Erfolgreich getestet | Datenprüfung |
| 1456 | Folge: Das Orchester füllt die Straßen: günstigere Preise in Zentralis. | ✅ Erfolgreich getestet | Datenprüfung |

## Verborgene Titanen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1457 | Titan Wipfelhorn erscheint und ist besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1458 | Titan Gischtgard erscheint und ist besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1459 | Titan Dschungolor erscheint und ist besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1460 | Titan Abyssaros erscheint und ist besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1461 | Titan Pharaleo erscheint und ist besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1462 | Titan Muspelur erscheint und ist besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1463 | Titan Magnetaur erscheint und ist besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1464 | Titan Hydrodon erscheint und ist besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |

## Geheime Champions

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1465 | Holm der Erste ist auffindbar und besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1466 | Das Spiegelkind ist auffindbar und besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1467 | Nulla ist auffindbar und besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1468 | Holunder & Varian ist auffindbar und besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1469 | Nummer Null ist auffindbar und besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1470 | Mama ist auffindbar und besiegbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |

## Turniere

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1471 | Teamcup der Region: Turnierbaum bis zum Sieg | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1472 | Regelcup: Turnierbaum bis zum Sieg | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1473 | Einladung der Orden: Turnierbaum bis zum Sieg | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1474 | Kleiner Cup: Turnierbaum bis zum Sieg | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1475 | Internationale Meisterschaft: Turnierbaum bis zum Sieg | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1476 | Doppel-Weltcup: Turnierbaum bis zum Sieg | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1477 | Team-Weltcup: Turnierbaum bis zum Sieg | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1478 | Runde der Kronen: Turnierbaum bis zum Sieg | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1479 | Einladung ohne Absender: Turnierbaum bis zum Sieg | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1480 | Blütenpokal: Turnierbaum bis zum Sieg | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1481 | Sonnenpokal: Turnierbaum bis zum Sieg | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1482 | Sturmpokal: Turnierbaum bis zum Sieg | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1483 | Eispokal: Turnierbaum bis zum Sieg | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |

## Leben in der Stadt

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1484 | Bewohner sind je Tageszeit an anderen Orten | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1485 | nachts gehen Bewohner nach Hause | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1486 | zum Feierabend laufen sie sichtbar los | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1487 | Bewohner sprechen über ihren Beruf | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1488 | Spielleitung in jeder Stadt erreichbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1489 | Minispiel angeln: durchspielbar, Medaille erreichbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1490 | Minispiel rennen: durchspielbar, Medaille erreichbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1491 | Minispiel melodie: durchspielbar, Medaille erreichbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1492 | Minispiel beeren: durchspielbar, Medaille erreichbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1493 | Minispiel lässt sich abbrechen | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1494 | keine Laufzeitfehler | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |

## Leistung

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1495 | nach einem 3D-Kampf liegt eine Messung vor | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1496 | Leistungstest endet mit einer Empfehlung | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1497 | keine Laufzeitfehler | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1498 | Messung auf schwachen Mobilgeräten | ⬜ Noch offen | noch nicht möglich |

## Einzelentwürfe

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1499 | Moosling: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1500 | Farnbock: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1501 | Wipfelhorn: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1502 | Funkelwelp: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1503 | Loderfuchs: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1504 | Infernarion: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1505 | Plitscher: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1506 | Strudlotter: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1507 | Gischtgard: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1508 | Kokolino: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1509 | Palmaffe: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1510 | Dschungolor: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1511 | Glutgeck: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1512 | Lavaran: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1513 | Vulkanosch: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1514 | Bläschi: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1515 | Mantaris: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1516 | Abyssaros: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1517 | Kaktini: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1518 | Stachelan: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1519 | Saguarrior: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1520 | Sonnkätz: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1521 | Sphingar: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1522 | Pharaleo: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1523 | Quellkröt: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1524 | Oasodo: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1525 | Testamarin: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1526 | Tannwicht: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1527 | Nadelgnom: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1528 | Boreagnar: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1529 | Aschpfötchen: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1530 | Glimmbär: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1531 | Muspelur: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1532 | Robbling: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1533 | Frackherr: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1534 | Admirarktis: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1535 | Dachgrün: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1536 | Efeuroid: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1537 | Hortimax: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1538 | Zündkerzi: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1539 | Turbolux: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1540 | Magnetaur: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1541 | Pfützli: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1542 | Kanalhai: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1543 | Hydrodon: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1544 | Ursylvan: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1545 | Moorgrimm: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1546 | Sturmfalkar: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1547 | Glocknair: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1548 | Maremora: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1549 | Kahurion: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1550 | Tifunax: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1551 | Perlantha: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1552 | Solkhamon: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1553 | Anubaris: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1554 | Dünenwyrm: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1555 | Djinnara: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1556 | Fimbuldrak: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1557 | Nornavelle: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1558 | Jorgrund: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1559 | Fenrakel: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1560 | Zentraxis: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1561 | Voltarion: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1562 | Kernmagnar: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1563 | Smogbert: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1564 | Aurelion: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1565 | Nihilith: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1566 | Chronaris: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1567 | Mimoselle: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1568 | Traumtaps: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1569 | Korallux: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1570 | Scherbengeist: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1571 | Umkehrix: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1572 | Sekundus: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |
| 1573 | Primaro: eigener Entwurf mit Merkmalen, Körperbau und Geste | ✅ Erfolgreich getestet | Datenprüfung |

## Verwandlungen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1574 | Resonanz: Schaltfläche vorhanden | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1575 | Resonanz: Vor- und Nachteil werden erklärt | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1576 | Resonanz: Gestalt wechselt im Kampf | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1577 | Resonanz: danach wieder normale Gestalt | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1578 | Titanform: Schaltfläche vorhanden | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1579 | Titanform: Vor- und Nachteil werden erklärt | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1580 | Titanform: Gestalt wechselt im Kampf | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1581 | Titanform: danach wieder normale Gestalt | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1582 | Elementarform: Schaltfläche vorhanden | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1583 | Elementarform: Vor- und Nachteil werden erklärt | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1584 | Elementarform: Gestalt wechselt im Kampf | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1585 | Elementarform: danach wieder normale Gestalt | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1586 | Einklang: Schaltfläche vorhanden | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1587 | Einklang: Vor- und Nachteil werden erklärt | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1588 | Einklang: Gestalt wechselt im Kampf | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1589 | Einklang: danach wieder normale Gestalt | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1590 | Titanenschlag „Urgewalt“ (Neutral) | ✅ Erfolgreich getestet | Datenprüfung |
| 1591 | Titanenschlag „Sonnensturz“ (Glut) | ✅ Erfolgreich getestet | Datenprüfung |
| 1592 | Titanenschlag „Sintflut“ (Flut) | ✅ Erfolgreich getestet | Datenprüfung |
| 1593 | Titanenschlag „Weltenwurzel“ (Flora) | ✅ Erfolgreich getestet | Datenprüfung |
| 1594 | Titanenschlag „Himmelsriss“ (Blitz) | ✅ Erfolgreich getestet | Datenprüfung |
| 1595 | Titanenschlag „Eiszeit“ (Frost) | ✅ Erfolgreich getestet | Datenprüfung |
| 1596 | Titanenschlag „Bergversetzer“ (Kraft) | ✅ Erfolgreich getestet | Datenprüfung |
| 1597 | Titanenschlag „Pesthauch“ (Gift) | ✅ Erfolgreich getestet | Datenprüfung |
| 1598 | Titanenschlag „Kontinentalbruch“ (Erde) | ✅ Erfolgreich getestet | Datenprüfung |
| 1599 | Titanenschlag „Orkanschwinge“ (Wind) | ✅ Erfolgreich getestet | Datenprüfung |
| 1600 | Titanenschlag „Traumkollaps“ (Psyche) | ✅ Erfolgreich getestet | Datenprüfung |
| 1601 | Titanenschlag „Schwarmflut“ (Chitin) | ✅ Erfolgreich getestet | Datenprüfung |
| 1602 | Titanenschlag „Gipfelfall“ (Fels) | ✅ Erfolgreich getestet | Datenprüfung |
| 1603 | Titanenschlag „Geisterstunde“ (Spuk) | ✅ Erfolgreich getestet | Datenprüfung |
| 1604 | Titanenschlag „Weltenbrüllen“ (Drache) | ✅ Erfolgreich getestet | Datenprüfung |
| 1605 | Titanenschlag „Sonnenfinsternis“ (Schatten) | ✅ Erfolgreich getestet | Datenprüfung |
| 1606 | Titanenschlag „Stahlgewitter“ (Metall) | ✅ Erfolgreich getestet | Datenprüfung |
| 1607 | Titanenschlag „Morgenröte“ (Licht) | ✅ Erfolgreich getestet | Datenprüfung |

## Element-Kombinationen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1608 | Kettenblitz (Flut + Blitz) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1609 | Dampfstoß (Flut + Glut) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1610 | Flächenbrand (Flora + Glut) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1611 | Schmelzbruch (Frost + Glut) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1612 | Schockfrost (Flut + Frost) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1613 | Schlammschlag (Erde + Flut) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1614 | Zwielicht (Licht + Schatten) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1615 | Wachtraum (Psyche + Spuk) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1616 | Giftwolke (Gift + Wind) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1617 | Magnetsturm (Metall + Blitz) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1618 | Trümmerschlag (Fels + Kraft) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1619 | Sternenfeuer (Drache + Licht) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1620 | Sporenregen (Flora + Chitin) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1621 | Sandstrahl (Erde + Wind) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1622 | Doppelklang (Neutral + Metall) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |
| 1623 | Glasregen (Erde + Glut) hat eigene Wirkung | ✅ Erfolgreich getestet | Datenprüfung |

## Hauptgeschichte

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1624 | Abschnitt 1 „Ein Morgen in Tauheim“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1625 | Abschnitt 2 „Der stumme Müller“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1626 | Abschnitt 3 „Orden 1: Birkenfurt“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1627 | Abschnitt 4 „Orden 2: Moosgrund“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1628 | Abschnitt 5 „Der Junge ohne Lied“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1629 | Abschnitt 6 „Orden 3: Glockenau“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1630 | Abschnitt 7 „Die hundertunderste Glocke“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1631 | Abschnitt 8 „Orden 4: Steinbruch“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1632 | Abschnitt 9 „Orden 5: Seeblick“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1633 | Abschnitt 10 „Kräftemessen am See“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1634 | Abschnitt 11 „Orden 6: Fachwerk“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1635 | Abschnitt 12 „Das Stille Archiv“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1636 | Abschnitt 13 „Orden 7: Nebelmoor“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1637 | Abschnitt 14 „Orden 8: Hochwacht“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1638 | Abschnitt 15 „Die Grünmark-Liga“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1639 | Abschnitt 16 „Ein Brief über das Meer“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1640 | Abschnitt 17 „Ankunft im Archipel“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1641 | Abschnitt 18 „Orden 1: Muschelbucht“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1642 | Abschnitt 19 „Orden 2: Palmira“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1643 | Abschnitt 20 „Orden 3: Riffstadt“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1644 | Abschnitt 21 „Das verstummte Riff“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1645 | Abschnitt 22 „Orden 4: Kahuna“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1646 | Abschnitt 23 „Orden 5: Mangrova“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1647 | Abschnitt 24 „Das Geisterschiff“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1648 | Abschnitt 25 „Orden 6: Sturmkap“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1649 | Abschnitt 26 „Orden 7: Atlantea“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1650 | Abschnitt 27 „Orden 8: Perlhafen“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1651 | Abschnitt 28 „Die Korallen-Liga“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1652 | Abschnitt 29 „Ein altes Foto“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1653 | Abschnitt 30 „Wo der Sand schweigt“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1654 | Abschnitt 31 „Orden 1: Dünenrast“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1655 | Abschnitt 32 „Orden 2: Basarabad“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1656 | Abschnitt 33 „Orden 3: Tonkrug“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1657 | Abschnitt 34 „Orden 4: Ruinas“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1658 | Abschnitt 35 „Orden 5: Tiefenfeste“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1659 | Abschnitt 36 „Im Grab der Könige“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1660 | Abschnitt 37 „Bohrturm Null“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1661 | Abschnitt 38 „Orden 6: Glasbrand“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1662 | Abschnitt 39 „Orden 7: Sternwarte“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1663 | Abschnitt 40 „Orden 8: Mondsenke“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1664 | Abschnitt 41 „Die Sonnen-Liga“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1665 | Abschnitt 42 „Der Himmel singt nicht mehr“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1666 | Abschnitt 43 „Orden 1: Kiefernwacht“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1667 | Abschnitt 44 „Orden 2: Runenstein“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1668 | Abschnitt 45 „Die Rune des Einen“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1669 | Abschnitt 46 „Orden 3: Schneeburg“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1670 | Abschnitt 47 „Orden 4: Gletschertor“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1671 | Abschnitt 48 „Orden 5: Dampfgrund“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1672 | Abschnitt 49 „Orden 6: Polarstation 7“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1673 | Abschnitt 50 „Orden 7: Frosthöhl“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1674 | Abschnitt 51 „Die Orgel im Eis“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1675 | Abschnitt 52 „Orden 8: Sturmspitze“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1676 | Abschnitt 53 „Die Eis-Liga“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1677 | Abschnitt 54 „Das Herz der Welt“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1678 | Abschnitt 55 „Orden 1: Schlotheim“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1679 | Abschnitt 56 „Orden 2: Neonia“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1680 | Abschnitt 57 „Orden 3: Kupferfeld“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1681 | Abschnitt 58 „Orden 4: Akademia“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1682 | Abschnitt 59 „Akte Nihilith“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1683 | Abschnitt 60 „Orden 5: Dampfkessel“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1684 | Abschnitt 61 „Orden 6: Untergrund“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1685 | Abschnitt 62 „Orden 7: Gartenring“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1686 | Abschnitt 63 „Turm der Stille“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1687 | Abschnitt 64 „Orden 8: Himmelsturm“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1688 | Abschnitt 65 „Die Welten-Liga“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1689 | Abschnitt 66 „Fünf Siegel“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1690 | Abschnitt 67 „Im Herzen des Nichts“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1691 | Abschnitt 68 „Heimkehr“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1692 | Abschnitt 69 „Die Kampfzone ruft“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1693 | Abschnitt 70 „Weltmeisterschaft“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1694 | Abschnitt 71 „Ein Duett“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |

## Nebenmissionen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1695 | „Runenscherbe gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1696 | „Der Ruf von Tauheim“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1697 | „Rätsel aus Birkenfurt“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1698 | „Freunde vom Typ Blitz“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1699 | „Feldstudie Route 2“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1700 | „Verschollen: Birkenstollen“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1701 | „Ein Voltmauzi für Glockenau“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1702 | „Quarzsplitter gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1703 | „Der Ruf von Steinbruch“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1704 | „Rätsel aus Steinbruch“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1705 | „Freunde vom Typ Glut“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1706 | „Feldstudie Route 5“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1707 | „Verschollen: Rotfelsmine“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1708 | „Ein Voltmauzi für Fachwerk“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1709 | „Runenscherbe gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1710 | „Der Ruf von Nebelmoor“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1711 | „Rätsel aus Hochwacht“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1712 | „Freunde vom Typ Metall“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1713 | „Feldstudie Route 9“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1714 | „Verschollen: Rotfelsmine“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1715 | „Der Ruf von Port Lagune“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1716 | „Rätsel aus Port Lagune“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1717 | „Freunde vom Typ Erde“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1718 | „Feldstudie Route 13“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1719 | „Verschollen: Tropfgrotte“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1720 | „Ein Flaumzwitschi für Palmira“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1721 | „Quarzsplitter gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1722 | „Der Ruf von Riffstadt“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1723 | „Rätsel aus Kahuna“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1724 | „Freunde vom Typ Frost“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1725 | „Feldstudie Route 17“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1726 | „Verschollen: Kahu-Schlot“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1727 | „Ein Böendraki für Sturmkap“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1728 | „Mondfeder gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1729 | „Der Ruf von Atlantea“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1730 | „Rätsel aus Atlantea“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1731 | „Freunde vom Typ Blitz“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1732 | „Feldstudie Route 20“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1733 | „Verschollen: Kahu-Schlot“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1734 | „Ein Funkelaquilor für Korallenthron“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1735 | „Rätsel aus Oasis Nur“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1736 | „Freunde vom Typ Schatten“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1737 | „Feldstudie Route 25“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1738 | „Verschollen: Rote Klamm“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1739 | „Ein Blechpieksi für Basarabad“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1740 | „Runenscherbe gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1741 | „Der Ruf von Tonkrug“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1742 | „Rätsel aus Tonkrug“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1743 | „Freunde vom Typ Spuk“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1744 | „Feldstudie Route 28“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1745 | „Verschollen: Königsgräber“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1746 | „Ein Schimmerzischi für Tiefenfeste“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1747 | „Wüstenrose gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1748 | „Der Ruf von Glasbrand“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1749 | „Rätsel aus Sternwarte“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1750 | „Freunde vom Typ Erde“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1751 | „Feldstudie Route 32“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1752 | „Verschollen: Königsgräber“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1753 | „Ein Dunkelmauzi für Sonnenthron“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1754 | „Runenscherbe gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1755 | „Freunde vom Typ Flut“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1756 | „Feldstudie Route 37“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1757 | „Verschollen: Dunkelwaldhöhle“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1758 | „Ein Funkfohli für Kiefernwacht“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1759 | „Heilkraut gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1760 | „Der Ruf von Runenstein“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1761 | „Rätsel aus Schneeburg“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1762 | „Freunde vom Typ Frost“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1763 | „Feldstudie Route 40“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1764 | „Verschollen: Dunkelwaldhöhle“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1765 | „Ein Grabzahni für Dampfgrund“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1766 | „Runenscherbe gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1767 | „Der Ruf von Polarstation 7“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1768 | „Rätsel aus Polarstation 7“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1769 | „Freunde vom Typ Flora“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1770 | „Feldstudie Route 43“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1771 | „Verschollen: Gletscherlabyrinth“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1772 | „Ein Wuchtflatti für Sturmspitze“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1773 | „Eisblume gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1774 | „Der Ruf von Eisthron“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1775 | „Feldstudie Route 49“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1776 | „Verschollen: Alte U-Bahn“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1777 | „Ein Traumklicki für Schlotheim“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1778 | „Glutharz gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1779 | „Der Ruf von Neonia“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1780 | „Rätsel aus Neonia“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1781 | „Freunde vom Typ Blitz“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1782 | „Feldstudie Route 51“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1783 | „Verschollen: Alte U-Bahn“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1784 | „Ein Zirpkristar für Akademia“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1785 | „Heilkraut gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1786 | „Der Ruf von Dampfkessel“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1787 | „Rätsel aus Untergrund“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1788 | „Freunde vom Typ Psyche“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1789 | „Feldstudie Route 55“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1790 | „Verschollen: Weltkern-Schacht“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1791 | „Ein Mooswebi für Himmelsturm“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1792 | „Quarzsplitter gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1793 | „Der Ruf von Weltenthron“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1794 | „Rätsel aus Weltenthron“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1795 | „Laternen im Nebel“ (Inselmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1796 | „Schildkrötenpost“ (Inselmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1797 | „Fels ohne Boden“ (Inselmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1798 | „Gesang der Walinsel“ (Inselmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1799 | „Schatz der Schrottinsel“ (Inselmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1800 | „Die Lichtung ohne Namen“ (Geheimmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1801 | „Schmugglerware“ (Geheimmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1802 | „Fata Morgana“ (Geheimmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1803 | „Wo der Schnee nicht fällt“ (Geheimmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1804 | „Gärten über der Stadt“ (Geheimmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1805 | „Der Wald ruft“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1806 | „Herzschlag der See“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1807 | „Kind der Sonne“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1808 | „Der erste Winter“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1809 | „Uhrwerk der Welt“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1810 | „Platz am Feuer“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1811 | „Wenn der Kahu träumt“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1812 | „Das Gewicht des Herzens“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1813 | „Der dritte Faden“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1814 | „Endlich gesehen“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1815 | „Das zurückgekehrte Licht“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1816 | „Geschenkte Zeit“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1817 | „Neues Leben“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1818 | „Der große Fang“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1819 | „Einmal um die Welt“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1820 | „Verwandlungskünstler“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1821 | „Publikumsliebling“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1822 | „Hundert Siege“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |

## Erfolge und Sammlungen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1823 | Erfolg „Erste Freunde“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1824 | Erfolg „Sammlerherz“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1825 | Erfolg „Lumi-Kenner“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1826 | Erfolg „Archivar“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1827 | Erfolg „Lebendes Lexikon“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1828 | Erfolg „Meister aller Lumis“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1829 | Erfolg „Neugierig“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1830 | Erfolg „Wachsam“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1831 | Erfolg „Allsehend“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1832 | Erfolg „Glückstag“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1833 | Erfolg „Funkeljäger“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1834 | Erfolg „Regenbogenfänger“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1835 | Erfolg „Formenforscher“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1836 | Erfolg „Gestaltwandler“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1837 | Erfolg „Meister der Formen“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1838 | Erfolg „Urzeitwecker“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1839 | Erfolg „Paläontologe“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1840 | Erfolg „Spielkind“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1841 | Erfolg „Allrounder“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1842 | Erfolg „Goldregen“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1843 | Erfolg „Aufwärmen“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1844 | Erfolg „Kampferprobt“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1845 | Erfolg „Unaufhaltsam“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1846 | Erfolg „Legende“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1847 | Erfolg „Herausforderer“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1848 | Erfolg „Trainerschreck“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1849 | Erfolg „Unbesiegt“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1850 | Erfolg „Turmbesteiger“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1851 | Erfolg „Turmherr“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1852 | Erfolg „Turmkönig“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1853 | Erfolg „Pokalsammler“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1854 | Erfolg „Seriensieger“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1855 | Erfolg „Punktlandung“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1856 | Erfolg „Scharfschütze“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1857 | Erfolg „Bosskämpfer“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1858 | Erfolg „Titanenbezwinger“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1859 | Erfolg „Im Einklang“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1860 | Erfolg „Perfekte Harmonie“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1861 | Erfolg „Spaziergänger“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1862 | Erfolg „Wanderer“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1863 | Erfolg „Weltenbummler“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1864 | Erfolg „Marathon“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1865 | Erfolg „Entdecker“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1866 | Erfolg „Kartograf“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1867 | Erfolg „Kennt jeden Stein“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1868 | Erfolg „Petri Heil“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1869 | Erfolg „Angelkönig“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1870 | Erfolg „Ein guter Anfang“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1871 | Erfolg „Stammgast“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1872 | Erfolg „Zuhause in Lumoria“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1873 | Erfolg „Sparschwein“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1874 | Erfolg „Goldesel“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1875 | Erfolg „Millionär“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1876 | Erfolg „Brutpflege“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1877 | Erfolg „Kinderstube“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1878 | Erfolg „Zuchtmeister“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1879 | Erfolg „Verwandlung“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1880 | Erfolg „Metamorphose“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1881 | Erfolg „Meister des Wandels“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1882 | Erfolg „Beste Freunde“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1883 | Erfolg „Rampenlicht“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1884 | Erfolg „Superstar“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1885 | Erfolg „Hilfsbereit“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1886 | Erfolg „Problemlöser“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1887 | Erfolg „Held aller Orte“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1888 | Erfolg „Laborassistent“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1889 | Erfolg „Forscher“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1890 | Erfolg „Doktor der Lumologie“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1891 | Erfolg „Das Lied und die Stille“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1892 | Erfolg „Weltmeister“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1893 | Erfolg „Alle Orden: Grünmark“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1894 | Erfolg „Champion: Grünmark“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1895 | Erfolg „Dex-Meister: Grünmark“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1896 | Erfolg „Alle Orden: Korallia“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1897 | Erfolg „Champion: Korallia“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1898 | Erfolg „Dex-Meister: Korallia“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1899 | Erfolg „Alle Orden: Sandrakesh“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1900 | Erfolg „Champion: Sandrakesh“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1901 | Erfolg „Dex-Meister: Sandrakesh“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1902 | Erfolg „Alle Orden: Nordhjelm“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1903 | Erfolg „Champion: Nordhjelm“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1904 | Erfolg „Dex-Meister: Nordhjelm“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1905 | Erfolg „Alle Orden: Zentralis“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1906 | Erfolg „Champion: Zentralis“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1907 | Erfolg „Dex-Meister: Zentralis“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1908 | Erfolg „Freund des Typs Neutral“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1909 | Erfolg „Freund des Typs Glut“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1910 | Erfolg „Freund des Typs Flut“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1911 | Erfolg „Freund des Typs Flora“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1912 | Erfolg „Freund des Typs Blitz“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1913 | Erfolg „Freund des Typs Frost“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1914 | Erfolg „Freund des Typs Kraft“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1915 | Erfolg „Freund des Typs Gift“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1916 | Erfolg „Freund des Typs Erde“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1917 | Erfolg „Freund des Typs Wind“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1918 | Erfolg „Freund des Typs Psyche“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1919 | Erfolg „Freund des Typs Chitin“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1920 | Erfolg „Freund des Typs Fels“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1921 | Erfolg „Freund des Typs Spuk“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1922 | Erfolg „Freund des Typs Drache“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1923 | Erfolg „Freund des Typs Schatten“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1924 | Erfolg „Freund des Typs Metall“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1925 | Erfolg „Freund des Typs Licht“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1926 | Erfolg „Freund des Lärms“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1927 | Erfolg „Feuerwerker“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1928 | Erfolg „Dreimal gestreichelt“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1929 | Erfolg „Nachteule“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1930 | Erfolg „Lieber lebendig“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1931 | Erfolg „Liebe auf den ersten Wurf“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1932 | Erfolg „Jenseits der Karte“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1933 | Erfolg „Alles fürs Team“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1934 | Erfolg „Zuhörer“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1935 | Erfolg „Vermittlerin aller Lager“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1936 | Erfolg „Chronist Lumorias“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1937 | Erfolg „Bekanntes Gesicht“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1938 | Erfolg „Man kennt sich“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1939 | Erfolg „Alle duzen dich“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1940 | Erfolg „Riesenflüsterer“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1941 | Erfolg „Bändiger der Titanen“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1942 | Erfolg „Pokalregal“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1943 | Erfolg „Vitrine voll“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1944 | Erfolg „Eigenes Museum“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1945 | Erfolg „Hinter allen Kronen“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1946 | Erfolg „Vier Pokale“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1947 | Erfolg „Einklang“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |

## Musik und Klang

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1948 | Eigenes Musikstück „Lied der ersten Stimme“ (titel) | ✅ Erfolgreich getestet | Datenprüfung |
| 1949 | Eigenes Musikstück „Morgentau“ (dorf) | ✅ Erfolgreich getestet | Datenprüfung |
| 1950 | Eigenes Musikstück „Hundert Glocken“ (stadt) | ✅ Erfolgreich getestet | Datenprüfung |
| 1951 | Eigenes Musikstück „Warme Hände“ (heilzentrum) | ✅ Erfolgreich getestet | Datenprüfung |
| 1952 | Eigenes Musikstück „Neugier“ (labor) | ✅ Erfolgreich getestet | Datenprüfung |
| 1953 | Eigenes Musikstück „Der Weg beginnt“ (route) | ✅ Erfolgreich getestet | Datenprüfung |
| 1954 | Eigenes Musikstück „Unter Wipfeln“ (route_wald) | ✅ Erfolgreich getestet | Datenprüfung |
| 1955 | Eigenes Musikstück „Salzwind“ (route_kueste) | ✅ Erfolgreich getestet | Datenprüfung |
| 1956 | Eigenes Musikstück „Karawane“ (route_wueste) | ✅ Erfolgreich getestet | Datenprüfung |
| 1957 | Eigenes Musikstück „Polarlicht“ (route_schnee) | ✅ Erfolgreich getestet | Datenprüfung |
| 1958 | Eigenes Musikstück „Tropfen im Dunkel“ (hoehle) | ✅ Erfolgreich getestet | Datenprüfung |
| 1959 | Eigenes Musikstück „Schwerelos“ (wasser) | ✅ Erfolgreich getestet | Datenprüfung |
| 1960 | Eigenes Musikstück „Verborgene Lichtung“ (geheim) | ✅ Erfolgreich getestet | Datenprüfung |
| 1961 | Eigenes Musikstück „Atem der Uralten“ (legende) | ✅ Erfolgreich getestet | Datenprüfung |
| 1962 | Eigenes Musikstück „Masken“ (versteck) | ✅ Erfolgreich getestet | Datenprüfung |
| 1963 | Eigenes Musikstück „Rückwärts tropfende Zeit“ (null) | ✅ Erfolgreich getestet | Datenprüfung |
| 1964 | Eigenes Musikstück „Wilde Begegnung“ (kampf) | ✅ Erfolgreich getestet | Datenprüfung |
| 1965 | Eigenes Musikstück „Auge in Auge“ (trainer) | ✅ Erfolgreich getestet | Datenprüfung |
| 1966 | Eigenes Musikstück „Halle der Orden“ (arena) | ✅ Erfolgreich getestet | Datenprüfung |
| 1967 | Eigenes Musikstück „Der Orden ruft“ (leiter) | ✅ Erfolgreich getestet | Datenprüfung |
| 1968 | Eigenes Musikstück „Die Stille kommt“ (boss) | ✅ Erfolgreich getestet | Datenprüfung |
| 1969 | Eigenes Musikstück „Urkraft“ (legendkampf) | ✅ Erfolgreich getestet | Datenprüfung |
| 1970 | Eigenes Musikstück „Thronsaal“ (liga) | ✅ Erfolgreich getestet | Datenprüfung |
| 1971 | Eigenes Musikstück „Krone der Welten“ (champion) | ✅ Erfolgreich getestet | Datenprüfung |
| 1972 | Eigenes Musikstück „Das Lied und die Stille“ (finale) | ✅ Erfolgreich getestet | Datenprüfung |
| 1973 | Eigenes Musikstück „Geschafft!“ (sieg) | ✅ Erfolgreich getestet | Datenprüfung |
| 1974 | Eigenes Musikstück „Verwandlung“ (entwicklung) | ✅ Erfolgreich getestet | Datenprüfung |
| 1975 | Eigenes Musikstück „Azur“ (endgame) | ✅ Erfolgreich getestet | Datenprüfung |
| 1976 | Fanggeräusche | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1977 | Entwicklungsklang | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1978 | Menüklänge | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1979 | Kampfklänge | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1980 | Schritte | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1981 | Wind, Regen und Wasser | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1982 | Rufe der Lumis | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1983 | Musik, Effekte und Umgebung getrennt regelbar | ✅ Erfolgreich getestet | Datenprüfung |

## Kampfsystem

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1984 | Kampfart „wild“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1985 | Kampfart „wild“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1986 | Kampfart „wild“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1987 | Kampfart „trainer“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1988 | Kampfart „trainer“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1989 | Kampfart „trainer“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1990 | Kampfart „arena“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1991 | Kampfart „arena“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1992 | Kampfart „arena“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1993 | Kampfart „liga“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1994 | Kampfart „liga“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1995 | Kampfart „liga“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1996 | Kampfart „boss“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1997 | Kampfart „boss“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1998 | Kampfart „boss“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1999 | Kampfart „turnier“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 2000 | Kampfart „turnier“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 2001 | Kampfart „turnier“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 2002 | Kampfart „spezial“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 2003 | Kampfart „spezial“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 2004 | Kampfart „spezial“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 2005 | Kampf bei Wetter „regen“ in der Oberfläche | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2006 | Kampf bei Wetter „sonne“ in der Oberfläche | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2007 | Kampf bei Wetter „sandsturm“ in der Oberfläche | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2008 | Kampf bei Wetter „schnee“ in der Oberfläche | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2009 | Kampf bei Wetter „nebel“ in der Oberfläche | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2010 | Kampf bei Wetter „gewitter“ in der Oberfläche | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2011 | Kampfoberfläche: alle Kampfarten bis zum Ende spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (5 Prüfungen) |
| 2012 | Flucht | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2013 | Kampfprotokoll einsehbar | 🟦 Bereits umgesetzt | im Browser gesehen |
| 2014 | Effektivität wird vor der Wahl angezeigt | 🟦 Bereits umgesetzt | im Browser gesehen |
| 2015 | Fangchance wird vor dem Wurf angezeigt | 🟦 Bereits umgesetzt | im Browser gesehen |

## Speichern

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2016 | Speichern und Laden erhält den Stand | ✅ Erfolgreich getestet | Regeltest |
| 2017 | Mindestens vier Spielstände | ✅ Erfolgreich getestet | Datenprüfung |
| 2018 | Code zum Übertragen | ✅ Erfolgreich getestet | Regeltest |
| 2019 | Beschädigte Daten werden erkannt | ✅ Erfolgreich getestet | Regeltest |
| 2020 | Neuere Version wird abgelehnt | ✅ Erfolgreich getestet | Regeltest |
| 2021 | Fortsetzen nach Neuladen | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2022 | Automatischer Stand überlebt geschlossenen Tab | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |

## Benutzeroberfläche

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2023 | Menü „Team“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2024 | Menü „Lumidex“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2025 | Menü „Tasche“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2026 | Menü „Karte“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2027 | Menü „Missionen“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2028 | Menü „Trainerkarte“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2029 | Menü „Sammlungen“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2030 | Menü „Erfolge“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2031 | Menü „Einstellungen“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2032 | Menü „Speichern“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2033 | Menü „Hilfe“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |

## Einrichtungen und Dienste

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2034 | Rolle „auftrag“ (r1t0) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2035 | Rolle „heilen“ (r1t0:heal) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2036 | Rolle „prof“ (r1t0:labor) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2037 | Rolle „leiter“ (r1t1:gym) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2038 | Rolle „attackenlehrer“ (r1t1:training) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2039 | Rolle „bahn“ (r1t3:bahnhof) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2040 | Rolle „markt_lehre“ (r1t3:markt) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2041 | Rolle „faehre“ (r1t5:hafen) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2042 | Rolle „wettbewerb“ (r1t6:wettbewerb) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2043 | Rolle „bewohner“ (r1t0) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2044 | Rolle „tausch“ (r1t0:heal) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2045 | Rolle „fossil“ (r1t0:labor) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2046 | Rolle „arenatipp“ (r1t1:gym) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2047 | Rolle „zucht“ (r1t2:zucht) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2048 | Rolle „markt_steine“ (r1t3:markt) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2049 | Rolle „ankauf“ (r1t3:markt) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2050 | Rolle „hotel“ (r1t5:hotel) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2051 | Rolle „mama“ (r1t0:heim) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2052 | Rolle „spezialladen“ (r1t7:spezial) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2053 | Rolle „ruhmeshalle“ (r1t9:liga) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2054 | Rolle „laden“ (r1t0:shop) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2055 | Rolle „geschenk“ (r1t0:haus0) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2056 | Rolle „training“ (r1t1:training) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2057 | Rolle „museum“ (r1t3:museum) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2058 | Rolle „markt_halten“ (r1t3:markt) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2059 | Rolle „forschung“ (r1t4:labor) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2060 | Rolle „bibliothek“ (r1t6:bibliothek) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2061 | Rolle „liga“ (r1t9:liga) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2062 | Rolle „turmladen“ (r6z:kampfturm) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2063 | Rolle „kampfarena“ (r1t8:kampfarena) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2064 | Rolle „kampfturm“ (r6z:kampfturm) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2065 | Rolle „weltstadion“ (r6z:welt) bedienbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |

## Geräte und Bedienung

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2066 | Hochformat: Steuerkreuz sichtbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2067 | Hochformat: Steuerkreuz bewegt die Figur | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2068 | Hochformat: Attacken liegen im Bild | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2069 | Hochformat: Kampf per Tippen spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2070 | Hochformat: Lumidex passt in die Breite | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2071 | Hochformat: Tasche passt in die Breite | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2072 | Hochformat: Karte passt in die Breite | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2073 | Hochformat: Einstellungen passt in die Breite | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2074 | Querformat: Steuerkreuz sichtbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2075 | Querformat: Steuerkreuz bewegt die Figur | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2076 | Querformat: Attacken liegen im Bild | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2077 | Querformat: Kampf per Tippen spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2078 | Querformat: Lumidex passt in die Breite | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2079 | Querformat: Tasche passt in die Breite | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2080 | Querformat: Karte passt in die Breite | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2081 | Querformat: Einstellungen passt in die Breite | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2082 | Tablet: Steuerkreuz sichtbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2083 | Tablet: Steuerkreuz bewegt die Figur | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2084 | Tablet: Attacken liegen im Bild | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2085 | Tablet: Kampf per Tippen spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2086 | Tablet: Lumidex passt in die Breite | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2087 | Tablet: Tasche passt in die Breite | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2088 | Tablet: Karte passt in die Breite | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2089 | Tablet: Einstellungen passt in die Breite | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 2090 | Test auf echtem iPhone und iPad (Safari) | ⬜ Noch offen | nur in Chromium mit simuliertem Touch geprüft |
| 2091 | Test auf echten Android-Geräten | ⬜ Noch offen | nur in Chromium mit simuliertem Touch geprüft |
| 2092 | Test in Firefox | ⬜ Noch offen | Browser stand in der Entwicklungsumgebung nicht zur Verfügung |

## Tageszeit und Wetter

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2093 | Sechs Tageszeiten | ✅ Erfolgreich getestet | Datenprüfung |
| 2094 | Zeitabhängige Begegnungen | ✅ Erfolgreich getestet | Datenprüfung |
| 2095 | Wetterabhängige Begegnungen | ✅ Erfolgreich getestet | Datenprüfung |

## Forschung

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2096 | Alle Fossilien rekonstruierbar | ✅ Erfolgreich getestet | Regeltest |
| 2097 | Fünf Laborstufen | ✅ Erfolgreich getestet | Datenprüfung |

## Erkundung und Bewegung

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2098 | Zoom, Ebenen und Markierungen auf der Karte | 🟦 Bereits umgesetzt | eingebaut und im Browser gesehen, ohne vollständige automatische Prüfung |
| 2099 | Schnellreise | 🟦 Bereits umgesetzt | eingebaut und im Browser gesehen, ohne vollständige automatische Prüfung |
| 2100 | Rad, Rennen, Surfen, Tauchen, Klettern | 🟦 Bereits umgesetzt | eingebaut und im Browser gesehen, ohne vollständige automatische Prüfung |
| 2101 | Begleiter folgt sichtbar und reagiert | 🟦 Bereits umgesetzt | eingebaut und im Browser gesehen, ohne vollständige automatische Prüfung |

## Grafik: 3D-Kämpfe

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2102 | In der 2D-Welt gibt es keine 3D-Leinwand und kein 3D-Modul wurde geladen | ✅ Erfolgreich getestet | Grafikprüfung im Browser: 0 Anfragen |
| 2103 | Übergangsblende deckt den Wechsel in den Kampf | ✅ Erfolgreich getestet | Grafikprüfung im Browser: bestanden |
| 2104 | Modelle Teil 2: alle Arten bewegen sich fehlerfrei | ✅ Erfolgreich getestet | Grafikprüfung im Browser: 522 Arten, 1881 Bewegungen, 0 ungültige Werte |
| 2105 | Modelle Teil 1: alle Arten bewegen sich fehlerfrei | ✅ Erfolgreich getestet | Grafikprüfung im Browser: 522 Arten, 1850 Bewegungen, 0 ungültige Werte |
| 2106 | Im Kampf läuft die 3D-Bühne | ✅ Erfolgreich getestet | Grafikprüfung im Browser: 11 nachgeladene Module |
| 2107 | Gerät ohne WebGL: Kampf läuft vollständig in 2D | ✅ Erfolgreich getestet | Grafikprüfung im Browser: bestanden |
| 2108 | Nach dem Kampf: 3D beendet, gleiche Stelle in der 2D-Welt | ✅ Erfolgreich getestet | Grafikprüfung im Browser: r1t0:heim,5,5 |
| 2109 | 18 Kampfplätze nacheinander: Speicher wird freigegeben | ✅ Erfolgreich getestet | Grafikprüfung im Browser: danach 27 Netze, 25 Texturen; Aufbau im Mittel 105 ms, höchstens 494 ms  |
| 2110 | Grafikkontext verloren: Kampf geht in 2D weiter | ✅ Erfolgreich getestet | Grafikprüfung im Browser: bestanden |
| 2111 | … und lässt sich zu Ende spielen | ✅ Erfolgreich getestet | Grafikprüfung im Browser: bestanden |
| 2112 | Keine Laufzeitfehler im Spielablauf | ✅ Erfolgreich getestet | Grafikprüfung im Browser: bestanden |
| 2113 | Alle Attacken laufen vollständig ab | ✅ Erfolgreich getestet | Grafikprüfung im Browser: 289 Attacken, längste bis Einschlag 1600 ms   |
| 2114 | Nach allen Attacken bleiben keine Wirkungen hängen | ✅ Erfolgreich getestet | Grafikprüfung im Browser: 0 Abläufe, 0 Netze |
| 2115 | Vorbei am Gegner: Ausweichen, Treffer, schwerer Treffer, Blocken | 🟦 Bereits umgesetzt | über Bildserien begutachtet; Schönheit ist nicht maschinell bewertbar |
| 2116 | Zustände: Verbrennung, Paralyse, Gift, Schlaf, Eis, Verwirrung | 🟦 Bereits umgesetzt | über Bildserien begutachtet; Schönheit ist nicht maschinell bewertbar |
| 2117 | Wetter und Feldwirkung im 3D-Kampf | 🟦 Bereits umgesetzt | über Bildserien begutachtet; Schönheit ist nicht maschinell bewertbar |
| 2118 | Fangen, Ausbrechen, Siegerpose, K. o. und Resonanz im 3D-Kampf | 🟦 Bereits umgesetzt | über Bildserien begutachtet; Schönheit ist nicht maschinell bewertbar |
| 2119 | Zwölf Lebensräume, Regionsbauten, Arena, Liga, Stadion und Versteck als 3D-Schauplatz | 🟦 Bereits umgesetzt | über Bildserien begutachtet; Schönheit ist nicht maschinell bewertbar |
| 2120 | Bildrate auf echten Handys und Grafikkarten gemessen | ⬜ Noch offen | hier stand nur Softwaregrafik zur Verfügung |
| 2121 | Jede der 1.044 Arten hat einen messbar eigenen 3D-Körper (Umrissvergleich ohne Farbe) | ✅ Erfolgreich getestet | Formvergleich |
| 2122 | Realistischer 3D-Stil mit Fell, Relief, Spiegelung und physikalischem Licht | 🟦 Bereits umgesetzt | im Browser begutachtet; wählbar unter Einstellungen → Darstellung |

## Grafik: Kreaturen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2123 | Fuchs: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2124 | Fuchs: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2125 | Katze: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2126 | Katze: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2127 | Wolf: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2128 | Wolf: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2129 | Bär: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2130 | Bär: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2131 | Hirsch: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2132 | Hirsch: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2133 | Pferd: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2134 | Pferd: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2135 | Nashorn: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2136 | Nashorn: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2137 | Maus: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2138 | Maus: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2139 | Hase: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2140 | Hase: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2141 | Igel: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2142 | Igel: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2143 | Löwe: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2144 | Löwe: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2145 | Mammut: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2146 | Mammut: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2147 | Echse: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2148 | Echse: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2149 | Drache: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2150 | Drache: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2151 | Affe: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2152 | Affe: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2153 | Kämpfer: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2154 | Kämpfer: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2155 | Beutler: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2156 | Beutler: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2157 | Pinguin: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2158 | Pinguin: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2159 | Golem: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2160 | Golem: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2161 | Kobold: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2162 | Kobold: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2163 | Singvogel: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2164 | Singvogel: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2165 | Eule: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2166 | Eule: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2167 | Greifvogel: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2168 | Greifvogel: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2169 | Watvogel: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2170 | Watvogel: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2171 | Fisch: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2172 | Fisch: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2173 | Raubfisch: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2174 | Raubfisch: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2175 | Rochen: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2176 | Rochen: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2177 | Schlange: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2178 | Schlange: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2179 | Seedrache: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2180 | Seedrache: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2181 | Käfer: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2182 | Käfer: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2183 | Spinne: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2184 | Spinne: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2185 | Falter: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2186 | Falter: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2187 | Biene: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2188 | Biene: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2189 | Schleim: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2190 | Schleim: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2191 | Qualle: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2192 | Qualle: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2193 | Pilz: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2194 | Pilz: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2195 | Blume: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2196 | Blume: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2197 | Baumwesen: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2198 | Baumwesen: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2199 | Geist: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2200 | Geist: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2201 | Irrlicht: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2202 | Irrlicht: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2203 | Schildkröte: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2204 | Schildkröte: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2205 | Krabbe: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2206 | Krabbe: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2207 | Kristall: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2208 | Kristall: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2209 | Maschine: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2210 | Maschine: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |
| 2211 | Rüstung: 3D-Modelle mit Skelett, Augen und eigener Form je Art | ✅ Erfolgreich getestet | Modellprüfung |
| 2212 | Rüstung: 2D-Sprites mit Schritt, Blinzeln und Rückansicht | ✅ Erfolgreich getestet | Bildprüfung |

## Grafik: Attacken

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2213 | Neutral: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2214 | Glut: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2215 | Flut: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2216 | Flora: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2217 | Blitz: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2218 | Frost: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2219 | Kraft: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2220 | Gift: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2221 | Erde: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2222 | Wind: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2223 | Psyche: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2224 | Chitin: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2225 | Fels: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2226 | Spuk: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2227 | Drache: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2228 | Schatten: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2229 | Metall: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |
| 2230 | Licht: eigener Elementstil und einmalige Inszenierung je Attacke | ✅ Erfolgreich getestet | Regieprüfung |

## Grafik: Personen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2231 | Trainerklasse „Knirps“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2232 | Trainerklasse „Göre“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2233 | Trainerklasse „Käfersammler“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2234 | Trainerklasse „Wanderer“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2235 | Trainerklasse „Fischer“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2236 | Trainerklasse „Forscherin“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2237 | Trainerklasse „Schwimmerin“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2238 | Trainerklasse „Rangerin“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2239 | Trainerklasse „Kampfkünstler“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2240 | Trainerklasse „Vogelfreund“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2241 | Trainerklasse „Medium“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2242 | Trainerklasse „Mechaniker“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2243 | Trainerklasse „Gärtnerin“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2244 | Trainerklasse „Gentleman“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2245 | Trainerklasse „Drachenbändiger“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2246 | Trainerklasse „Eiskunstläuferin“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2247 | Trainerklasse „Nomade“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2248 | Trainerklasse „Ass-Trainerin“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2249 | Trainerklasse „Veteran“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2250 | Trainerklasse „Zwillinge“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2251 | Trainerklasse „Punk“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2252 | Trainerklasse „Ruinenforscher“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2253 | Trainerklasse „Agent der Stille“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2254 | Trainerklasse „Vorstand der Stille“: eigener Schnitt, Beiwerk und Weltfigur in allen Posen | ✅ Erfolgreich getestet | Bildprüfung |
| 2255 | Porträts mit Augenfarben, Stimmung und Altersstufen | 🟦 Bereits umgesetzt | im Browser begutachtet |
| 2256 | 3D-Trainer mit Kleidung, Händen und Frisuren aus Strähnen | 🟦 Bereits umgesetzt | im Browser begutachtet |
| 2257 | Publikum aus eigenen Figuren | 🟦 Bereits umgesetzt | im Browser begutachtet |
| 2258 | Kleiderschrank bei Spielbeginn und in der Trainerkarte | 🟦 Bereits umgesetzt | im Browser begutachtet |

## Grafik: 2D-Welt

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2259 | Wind in Pflanzen und hohem Gras | 🟦 Bereits umgesetzt | im Browser begutachtet |
| 2260 | Spiegelungen, Uferschaum und Kielwasser | 🟦 Bereits umgesetzt | im Browser begutachtet |
| 2261 | Wandernde Schatten, Morgenröte und Abendrot | 🟦 Bereits umgesetzt | im Browser begutachtet |
| 2262 | Gehen, Rennen, Springen, Rad, Surfen, Klettern, Angeln, Aufheben, Winken | 🟦 Bereits umgesetzt | im Browser begutachtet |
| 2263 | Gefühlsblasen für Bewohner und Begleiter | 🟦 Bereits umgesetzt | im Browser begutachtet |
| 2264 | Stimmungsteilchen je Lebensraum | 🟦 Bereits umgesetzt | im Browser begutachtet |
| 2265 | Entwicklung bleibt 2D und hat eigenen Zauber | 🟦 Bereits umgesetzt | im Browser begutachtet |

## Qualität

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2266 | Komplettdurchlauf von Hand durch einen Menschen | ⬜ Noch offen | bisher automatische Durchläufe mit starkem Team |

## Barrierefreiheit

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2267 | Vollständige Bedienung mit Bildschirmleser | 🟨 In Bearbeitung | Dialoge und Menüs sind beschriftet, die Spielwelt selbst nicht |
| 2268 | Große Schrift, hoher Kontrast, weniger Bewegung | 🟦 Bereits umgesetzt | in den Einstellungen |
| 2269 | Tasten frei belegbar | 🟦 Bereits umgesetzt | in den Einstellungen |

## Grafik

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 2270 | Jede Kreatur wird aus Bauplan, Typ und Startwert als eigenes Pixelbild gezeichnet | 🟦 Bereits umgesetzt | im Programm erzeugt |
| 2271 | Von Hand gezeichnete Einzelbilder für alle 1.044 Kreaturen | ⬜ Noch offen | Arten desselben Bauplans sehen sich ähnlich |
| 2272 | Eigene mehrstufige Angriffs-Animationen pro Kreatur | 🟦 Bereits umgesetzt | 24 mehrphasige Angriffsbewegungen, je Bauplan ausgeführt und je Art in Tempo, Seite, Neigung und Schwung abgewandelt |
