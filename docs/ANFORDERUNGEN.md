# Entwicklungs-Checkliste

Diese Datei wird mit `npm run anforderungen` erzeugt. Sie prüft **1442 Anforderungen** am echten Spielinhalt.
„Erfolgreich getestet“ heißt: Eine automatische Prüfung lief gerade fehlerfrei. „Bereits umgesetzt“ heißt: eingebaut, aber ohne eigenen automatischen Nachweis.

| Status | Anzahl |
|---|---|
| ✅ Erfolgreich getestet | 1334 |
| 🟦 Bereits umgesetzt | 96 |
| 🟨 In Bearbeitung | 2 |
| ⬜ Noch offen | 8 |
| 🟥 Fehlerhaft | 2 |

## Bereiche

| Bereich | ✅ | 🟦 | 🟨 | ⬜ | 🟥 |
|---|---|---|---|---|---|
| Welt und Regionen | 72 | 0 | 1 | 0 | 0 |
| Städte und Orte | 214 | 0 | 0 | 0 | 0 |
| Routen | 108 | 0 | 0 | 0 | 0 |
| Höhlen, Tiefen und Geheimgebiete | 56 | 0 | 0 | 0 | 0 |
| Kreaturen | 49 | 0 | 0 | 0 | 2 |
| Typen | 37 | 0 | 0 | 0 | 0 |
| Attacken | 90 | 0 | 0 | 0 | 0 |
| Fähigkeiten | 108 | 0 | 0 | 0 | 0 |
| Entwicklungen | 16 | 1 | 0 | 0 | 0 |
| Formen | 13 | 0 | 0 | 0 | 0 |
| Legendäre Lumis | 60 | 0 | 0 | 0 | 0 |
| Fangsystem | 23 | 1 | 0 | 0 | 0 |
| Inventar | 12 | 0 | 0 | 0 | 0 |
| Wirtschaft | 12 | 0 | 0 | 0 | 0 |
| Trainer | 24 | 0 | 0 | 0 | 0 |
| Arenen | 80 | 0 | 0 | 0 | 0 |
| Liga | 25 | 0 | 0 | 1 | 0 |
| Hauptgeschichte | 28 | 43 | 0 | 0 | 0 |
| Nebenmissionen | 128 | 0 | 0 | 0 | 0 |
| Erfolge und Sammlungen | 108 | 0 | 0 | 0 | 0 |
| Musik und Klang | 29 | 7 | 0 | 0 | 0 |
| Kampfsystem | 21 | 11 | 0 | 0 | 0 |
| Speichern | 5 | 2 | 0 | 0 | 0 |
| Benutzeroberfläche | 11 | 0 | 0 | 0 | 0 |
| Geräte und Bedienung | 0 | 24 | 0 | 3 | 0 |
| Tageszeit und Wetter | 3 | 0 | 0 | 0 | 0 |
| Forschung | 2 | 0 | 0 | 0 | 0 |
| Erkundung und Bewegung | 0 | 4 | 0 | 0 | 0 |
| Qualität | 0 | 0 | 0 | 1 | 0 |
| Barrierefreiheit | 0 | 2 | 1 | 0 | 0 |
| Grafik | 0 | 1 | 0 | 2 | 0 |
| Leistung | 0 | 0 | 0 | 1 | 0 |

## Noch offen, in Bearbeitung oder fehlerhaft

- 🟥 Fehlerhaft: Kreaturen – Mindestens 40 Lumis vom Typ Chitin (Datenprüfung)
- 🟥 Fehlerhaft: Kreaturen – Mindestens 40 Lumis vom Typ Drache (Datenprüfung)
- ⬜ Noch offen: Geräte und Bedienung – Test auf echtem iPhone und iPad (Safari) (nur in Chromium mit simuliertem Touch geprüft)
- ⬜ Noch offen: Geräte und Bedienung – Test auf echten Android-Geräten (nur in Chromium mit simuliertem Touch geprüft)
- ⬜ Noch offen: Geräte und Bedienung – Test in Firefox (Browser stand in der Entwicklungsumgebung nicht zur Verfügung)
- ⬜ Noch offen: Qualität – Komplettdurchlauf von Hand durch einen Menschen (bisher automatische Durchläufe mit starkem Team)
- 🟨 In Bearbeitung: Barrierefreiheit – Vollständige Bedienung mit Bildschirmleser (Dialoge und Menüs sind beschriftet, die Spielwelt selbst nicht)
- ⬜ Noch offen: Grafik – Von Hand gezeichnete Einzelbilder für alle 1.044 Kreaturen (Arten desselben Bauplans sehen sich ähnlich)
- ⬜ Noch offen: Grafik – Eigene mehrstufige Angriffs-Animationen pro Kreatur (Attacken sind animiert, Kreaturen bewegen sich nur einfach)
- 🟨 In Bearbeitung: Welt und Regionen – Echtzeit-Ereignisse zu festen Kalendertagen (Tages- und Wochenmissionen vorhanden, keine Jahresfeste)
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
| 73 | Echtzeit-Ereignisse zu festen Kalendertagen | 🟨 In Bearbeitung | Tages- und Wochenmissionen vorhanden, keine Jahresfeste |

## Städte und Orte

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 74 | Tauheim (r1t0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 75 | Birkenfurt (r1t1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 76 | Moosgrund (r1t2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 77 | Glockenau (r1t3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 78 | Steinbruch (r1t4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 79 | Seeblick (r1t5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 80 | Fachwerk (r1t6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 81 | Nebelmoor (r1t7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 82 | Hochwacht (r1t8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 83 | Eichenthron (r1t9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 84 | Port Lagune (r2t0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 85 | Muschelbucht (r2t1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 86 | Palmira (r2t2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 87 | Riffstadt (r2t3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 88 | Kahuna (r2t4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 89 | Mangrova (r2t5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 90 | Sturmkap (r2t6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 91 | Atlantea (r2t7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 92 | Perlhafen (r2t8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 93 | Korallenthron (r2t9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 94 | Oasis Nur (r3t0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 95 | Dünenrast (r3t1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 96 | Basarabad (r3t2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 97 | Tonkrug (r3t3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 98 | Ruinas (r3t4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 99 | Tiefenfeste (r3t5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 100 | Glasbrand (r3t6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 101 | Sternwarte (r3t7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 102 | Mondsenke (r3t8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 103 | Sonnenthron (r3t9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 104 | Fjordheim (r4t0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 105 | Kiefernwacht (r4t1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 106 | Runenstein (r4t2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 107 | Schneeburg (r4t3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 108 | Gletschertor (r4t4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 109 | Dampfgrund (r4t5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 110 | Polarstation 7 (r4t6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 111 | Frosthöhl (r4t7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 112 | Sturmspitze (r4t8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 113 | Eisthron (r4t9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 114 | Neuhafen (r5t0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 115 | Schlotheim (r5t1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 116 | Neonia (r5t2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 117 | Kupferfeld (r5t3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 118 | Akademia (r5t4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 119 | Dampfkessel (r5t5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 120 | Untergrund (r5t6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 121 | Gartenring (r5t7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 122 | Himmelsturm (r5t8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 123 | Weltenthron (r5t9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 124 | Azur-Atoll · Kampfzone (r6z): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 125 | Tauheim: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 126 | Tauheim: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 127 | Tauheim: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 128 | Birkenfurt: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 129 | Birkenfurt: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 130 | Birkenfurt: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 131 | Moosgrund: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 132 | Moosgrund: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 133 | Moosgrund: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 134 | Glockenau: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 135 | Glockenau: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 136 | Glockenau: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 137 | Steinbruch: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 138 | Steinbruch: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 139 | Steinbruch: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 140 | Seeblick: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 141 | Seeblick: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 142 | Seeblick: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 143 | Fachwerk: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 144 | Fachwerk: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 145 | Fachwerk: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 146 | Nebelmoor: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 147 | Nebelmoor: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 148 | Nebelmoor: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 149 | Hochwacht: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 150 | Hochwacht: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 151 | Hochwacht: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 152 | Eichenthron: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 153 | Eichenthron: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 154 | Eichenthron: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 155 | Port Lagune: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 156 | Port Lagune: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 157 | Port Lagune: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 158 | Muschelbucht: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 159 | Muschelbucht: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 160 | Muschelbucht: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 161 | Palmira: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 162 | Palmira: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 163 | Palmira: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 164 | Riffstadt: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 165 | Riffstadt: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 166 | Riffstadt: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 167 | Kahuna: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 168 | Kahuna: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 169 | Kahuna: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 170 | Mangrova: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 171 | Mangrova: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 172 | Mangrova: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 173 | Sturmkap: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 174 | Sturmkap: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 175 | Sturmkap: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 176 | Atlantea: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 177 | Atlantea: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 178 | Atlantea: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 179 | Perlhafen: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 180 | Perlhafen: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 181 | Perlhafen: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 182 | Korallenthron: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 183 | Korallenthron: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 184 | Korallenthron: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 185 | Oasis Nur: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 186 | Oasis Nur: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 187 | Oasis Nur: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 188 | Dünenrast: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 189 | Dünenrast: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 190 | Dünenrast: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 191 | Basarabad: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 192 | Basarabad: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 193 | Basarabad: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 194 | Tonkrug: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 195 | Tonkrug: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 196 | Tonkrug: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 197 | Ruinas: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 198 | Ruinas: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 199 | Ruinas: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 200 | Tiefenfeste: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 201 | Tiefenfeste: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 202 | Tiefenfeste: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 203 | Glasbrand: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 204 | Glasbrand: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 205 | Glasbrand: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 206 | Sternwarte: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 207 | Sternwarte: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 208 | Sternwarte: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 209 | Mondsenke: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 210 | Mondsenke: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 211 | Mondsenke: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 212 | Sonnenthron: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 213 | Sonnenthron: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 214 | Sonnenthron: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 215 | Fjordheim: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 216 | Fjordheim: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 217 | Fjordheim: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 218 | Kiefernwacht: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 219 | Kiefernwacht: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 220 | Kiefernwacht: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 221 | Runenstein: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 222 | Runenstein: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 223 | Runenstein: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 224 | Schneeburg: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 225 | Schneeburg: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 226 | Schneeburg: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 227 | Gletschertor: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 228 | Gletschertor: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 229 | Gletschertor: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 230 | Dampfgrund: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 231 | Dampfgrund: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 232 | Dampfgrund: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 233 | Polarstation 7: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 234 | Polarstation 7: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 235 | Polarstation 7: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 236 | Frosthöhl: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 237 | Frosthöhl: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 238 | Frosthöhl: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 239 | Sturmspitze: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 240 | Sturmspitze: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 241 | Sturmspitze: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 242 | Eisthron: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 243 | Eisthron: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 244 | Eisthron: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 245 | Neuhafen: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 246 | Neuhafen: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 247 | Neuhafen: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 248 | Schlotheim: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 249 | Schlotheim: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 250 | Schlotheim: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 251 | Neonia: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 252 | Neonia: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 253 | Neonia: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 254 | Kupferfeld: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 255 | Kupferfeld: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 256 | Kupferfeld: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 257 | Akademia: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 258 | Akademia: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 259 | Akademia: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 260 | Dampfkessel: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 261 | Dampfkessel: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 262 | Dampfkessel: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 263 | Untergrund: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 264 | Untergrund: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 265 | Untergrund: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 266 | Gartenring: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 267 | Gartenring: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 268 | Gartenring: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 269 | Himmelsturm: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 270 | Himmelsturm: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 271 | Himmelsturm: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 272 | Weltenthron: Heilzentrum, Geschäft und Wohnhäuser betretbar | ✅ Erfolgreich getestet | Datenprüfung |
| 273 | Weltenthron: mindestens fünf Bewohner im Freien | ✅ Erfolgreich getestet | Datenprüfung |
| 274 | Weltenthron: jedes Gebäude hat Tür hinein und heraus | ✅ Erfolgreich getestet | Datenprüfung |
| 275 | Einrichtung Forschungslabor existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 276 | Einrichtung Arena existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 277 | Einrichtung Wettbewerbshalle existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 278 | Einrichtung Hotel existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 279 | Einrichtung Hafen existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 280 | Einrichtung Bahnhof existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 281 | Einrichtung Museum existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 282 | Einrichtung Bibliothek existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 283 | Einrichtung Trainingszentrum existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 284 | Einrichtung Zuchtstation existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 285 | Einrichtung Kampfarena existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 286 | Einrichtung Markthalle existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |
| 287 | Einrichtung Spezialgeschäft existiert mit eigenem Innenraum | ✅ Erfolgreich getestet | Datenprüfung |

## Routen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 288 | Route 1 · Kornpfad (r1r1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 289 | Route 2 · Waldweg (r1r2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 290 | Route 3 · Heuwiesen (r1r3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 291 | Route 4 · Felsgrat (r1r4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 292 | Route 5 · Küstenweg (r1r5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 293 | Route 6 · Heuwiesen (r1r6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 294 | Route 7 · Schilfweg (r1r7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 295 | Route 8 · Gebirgspass (r1r8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 296 | Route 9 · Farnpfad (r1r9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 297 | Route 10 · Felsgrat (r1x0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 298 | Route 11 · Blumenweg (r1x1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 299 | Route 13 · Küstenweg (r2r1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 300 | Route 14 · Dünensaum (r2r2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 301 | Route 15 · Kornpfad (r2r3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 302 | Route 16 · Aschepfad (r2r4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 303 | Route 17 · Nebelpfad (r2r5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 304 | Route 18 · Felsgrat (r2r6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 305 | Route 19 · Küstenweg (r2r7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 306 | Route 20 · Dünensaum (r2r8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 307 | Route 21 · Möwenstrand (r2r9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 308 | Route 22 · Küstenweg (r2x0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 309 | Route 25 · Dünenmeer (r3r1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 310 | Route 26 · Rote Straße (r3r2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 311 | Route 27 · Gebirgspass (r3r3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 312 | Route 28 · Dünenmeer (r3r4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 313 | Route 29 · Rote Straße (r3r5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 314 | Route 30 · Aschepfad (r3r6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 315 | Route 31 · Klippensteig (r3r7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 316 | Route 32 · Felsgrat (r3r8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 317 | Route 33 · Karawanenpfad (r3r9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 318 | Route 34 · Dünenmeer (r3x0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 319 | Route 35 · Rote Straße (r3x1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 320 | Route 37 · Wipfelsteig (r4r1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 321 | Route 38 · Waldweg (r4r2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 322 | Route 39 · Frostweg (r4r3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 323 | Route 40 · Firnfeld (r4r4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 324 | Route 41 · Aschepfad (r4r5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 325 | Route 42 · Frostweg (r4r6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 326 | Route 43 · Firnfeld (r4r7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 327 | Route 44 · Gebirgspass (r4r8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 328 | Route 45 · Frostweg (r4r9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 329 | Route 46 · Firnfeld (r4x0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 330 | Route 49 · Ringstraße (r5r1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 331 | Route 50 · Industrieweg (r5r2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 332 | Route 51 · Rote Straße (r5r3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 333 | Route 52 · Blumenweg (r5r4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 334 | Route 53 · Glutsteig (r5r5): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 335 | Route 54 · Felsgrat (r5r6): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 336 | Route 55 · Waldweg (r5r7): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 337 | Route 56 · Industrieweg (r5r8): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 338 | Route 57 · Felsgrat (r5r9): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 339 | Route 58 · Ringstraße (r5x0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 340 | Route 59 · Farnpfad (r5x1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 341 | Route 60 · Allee (r5x2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 342 | Route 1 · Kornpfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 343 | Route 2 · Waldweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 344 | Route 3 · Heuwiesen: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 345 | Route 4 · Felsgrat: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 346 | Route 5 · Küstenweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 347 | Route 6 · Heuwiesen: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 348 | Route 7 · Schilfweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 349 | Route 8 · Gebirgspass: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 350 | Route 9 · Farnpfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 351 | Route 10 · Felsgrat: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 352 | Route 11 · Blumenweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 353 | Route 13 · Küstenweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 354 | Route 14 · Dünensaum: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 355 | Route 15 · Kornpfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 356 | Route 16 · Aschepfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 357 | Route 17 · Nebelpfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 358 | Route 18 · Felsgrat: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 359 | Route 19 · Küstenweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 360 | Route 20 · Dünensaum: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 361 | Route 21 · Möwenstrand: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 362 | Route 22 · Küstenweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 363 | Route 25 · Dünenmeer: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 364 | Route 26 · Rote Straße: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 365 | Route 27 · Gebirgspass: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 366 | Route 28 · Dünenmeer: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 367 | Route 29 · Rote Straße: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 368 | Route 30 · Aschepfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 369 | Route 31 · Klippensteig: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 370 | Route 32 · Felsgrat: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 371 | Route 33 · Karawanenpfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 372 | Route 34 · Dünenmeer: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 373 | Route 35 · Rote Straße: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 374 | Route 37 · Wipfelsteig: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 375 | Route 38 · Waldweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 376 | Route 39 · Frostweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 377 | Route 40 · Firnfeld: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 378 | Route 41 · Aschepfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 379 | Route 42 · Frostweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 380 | Route 43 · Firnfeld: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 381 | Route 44 · Gebirgspass: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 382 | Route 45 · Frostweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 383 | Route 46 · Firnfeld: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 384 | Route 49 · Ringstraße: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 385 | Route 50 · Industrieweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 386 | Route 51 · Rote Straße: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 387 | Route 52 · Blumenweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 388 | Route 53 · Glutsteig: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 389 | Route 54 · Felsgrat: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 390 | Route 55 · Waldweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 391 | Route 56 · Industrieweg: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 392 | Route 57 · Felsgrat: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 393 | Route 58 · Ringstraße: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 394 | Route 59 · Farnpfad: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 395 | Route 60 · Allee: wilde Lumis und Trainer vorhanden | ✅ Erfolgreich getestet | Datenprüfung |

## Höhlen, Tiefen und Geheimgebiete

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 396 | Birkenstollen (r1h1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 397 | Rotfelsmine Eingang (r1h2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 398 | Rotfelsmine U1 (r1h2b1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 399 | Stilles Archiv Eingang (r1v): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 400 | Stilles Archiv U1 (r1vb1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 401 | Spiegelgrund (r1u): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 402 | Hain des Anfangs (r1s): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 403 | Vergessene Lichtung (r1g): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 404 | Nebelinsel (r1i): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 405 | Tropfgrotte (r2h1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 406 | Kahu-Schlot Eingang (r2h2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 407 | Kahu-Schlot U1 (r2h2b1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 408 | Versunkenes Frachtschiff Eingang (r2v): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 409 | Versunkenes Frachtschiff U1 (r2vb1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 410 | Großes Riff Eingang (r2u): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 411 | Großes Riff U1 (r2ub1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 412 | Tempel der Gezeiten (r2s): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 413 | Schmugglerbucht (r2g): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 414 | Schildkröteninsel (r2i): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 415 | Rote Klamm (r3h1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 416 | Königsgräber Eingang (r3h2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 417 | Königsgräber U1 (r3h2b1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 418 | Königsgräber U2 (r3h2b2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 419 | Bohrturm Null Eingang (r3v): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 420 | Bohrturm Null U1 (r3vb1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 421 | Verborgener Quellsee (r3u): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 422 | Kammer der Mittagssonne (r3s): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 423 | Fata-Morgana-Oase (r3g): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 424 | Schwebender Fels (r3i): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 425 | Dunkelwaldhöhle (r4h1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 426 | Gletscherlabyrinth Eingang (r4h2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 427 | Gletscherlabyrinth U1 (r4h2b1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 428 | Gletscherlabyrinth U2 (r4h2b2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 429 | Eisbrecher „Stille“ Eingang (r4v): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 430 | Eisbrecher „Stille“ U1 (r4vb1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 431 | Schwarzer Fjord (r4u): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 432 | Halle der Polarnacht (r4s): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 433 | Tal des warmen Windes (r4g): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 434 | Walinsel (r4i): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 435 | Alte U-Bahn Eingang (r5h1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 436 | Alte U-Bahn U1 (r5h1b1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 437 | Weltkern-Schacht Eingang (r5h2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 438 | Weltkern-Schacht U1 (r5h2b1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 439 | Weltkern-Schacht U2 (r5h2b2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 440 | Turm der Stille Eingang (r5v): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 441 | Turm der Stille U1 (r5vb1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 442 | Turm der Stille U2 (r5vb2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 443 | Gefluteter Bezirk (r5u): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 444 | Ur-Observatorium (r5s): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 445 | Dachgärten (r5g): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 446 | Schrottinsel (r5i): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 447 | Schwelle (r6m0): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 448 | Scherbenmeer (r6m1): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 449 | Umgekehrter Wald (r6m2): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 450 | Uhrwerk der Stille (r6m3): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |
| 451 | Herz des Nichts (r6m4): Karte begehbar, alle Übergänge erreichbar | ✅ Erfolgreich getestet | Wegsuche |

## Kreaturen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 452 | Über 1.000 eigenständige Kreaturen | ✅ Erfolgreich getestet | Datenprüfung |
| 453 | Jede Kreatur hat: eindeutiger Name | ✅ Erfolgreich getestet | Datenprüfung |
| 454 | Jede Kreatur hat: Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 455 | Jede Kreatur hat: Hintergrundgeschichte | ✅ Erfolgreich getestet | Datenprüfung |
| 456 | Jede Kreatur hat: Größe und Gewicht | ✅ Erfolgreich getestet | Datenprüfung |
| 457 | Jede Kreatur hat: sechs Basiswerte | ✅ Erfolgreich getestet | Datenprüfung |
| 458 | Jede Kreatur hat: Fähigkeiten einschließlich einer verborgenen | ✅ Erfolgreich getestet | Datenprüfung |
| 459 | Jede Kreatur hat: Attackenliste | ✅ Erfolgreich getestet | Datenprüfung |
| 460 | Jede Kreatur hat: Fundort oder Erhalt im Spiel | ✅ Erfolgreich getestet | Datenprüfung |
| 461 | Jede Kreatur hat: Zuchtgruppe | ✅ Erfolgreich getestet | Datenprüfung |
| 462 | Jede Kreatur hat: Fanghinweis | ✅ Erfolgreich getestet | Datenprüfung |
| 463 | Jede Kreatur hat: Geschlechterverteilung | ✅ Erfolgreich getestet | Datenprüfung |
| 464 | Jede Kreatur hat: eigener Bauplan mit eigenem Startwert für die Grafik | ✅ Erfolgreich getestet | Datenprüfung |
| 465 | Grünmark: Seltenheitsstufe Gewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 466 | Grünmark: Seltenheitsstufe Ungewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 467 | Grünmark: Seltenheitsstufe Selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 468 | Grünmark: Seltenheitsstufe Sehr selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 469 | Korallia: Seltenheitsstufe Gewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 470 | Korallia: Seltenheitsstufe Ungewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 471 | Korallia: Seltenheitsstufe Selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 472 | Korallia: Seltenheitsstufe Sehr selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 473 | Sandrakesh: Seltenheitsstufe Gewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 474 | Sandrakesh: Seltenheitsstufe Ungewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 475 | Sandrakesh: Seltenheitsstufe Selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 476 | Sandrakesh: Seltenheitsstufe Sehr selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 477 | Nordhjelm: Seltenheitsstufe Gewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 478 | Nordhjelm: Seltenheitsstufe Ungewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 479 | Nordhjelm: Seltenheitsstufe Selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 480 | Nordhjelm: Seltenheitsstufe Sehr selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 481 | Zentralis: Seltenheitsstufe Gewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 482 | Zentralis: Seltenheitsstufe Ungewöhnlich ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 483 | Zentralis: Seltenheitsstufe Selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 484 | Zentralis: Seltenheitsstufe Sehr selten ist vertreten | ✅ Erfolgreich getestet | Datenprüfung |
| 485 | Mindestens 40 Lumis vom Typ Neutral | ✅ Erfolgreich getestet | Datenprüfung |
| 486 | Mindestens 40 Lumis vom Typ Glut | ✅ Erfolgreich getestet | Datenprüfung |
| 487 | Mindestens 40 Lumis vom Typ Flut | ✅ Erfolgreich getestet | Datenprüfung |
| 488 | Mindestens 40 Lumis vom Typ Flora | ✅ Erfolgreich getestet | Datenprüfung |
| 489 | Mindestens 40 Lumis vom Typ Blitz | ✅ Erfolgreich getestet | Datenprüfung |
| 490 | Mindestens 40 Lumis vom Typ Frost | ✅ Erfolgreich getestet | Datenprüfung |
| 491 | Mindestens 40 Lumis vom Typ Kraft | ✅ Erfolgreich getestet | Datenprüfung |
| 492 | Mindestens 40 Lumis vom Typ Gift | ✅ Erfolgreich getestet | Datenprüfung |
| 493 | Mindestens 40 Lumis vom Typ Erde | ✅ Erfolgreich getestet | Datenprüfung |
| 494 | Mindestens 40 Lumis vom Typ Wind | ✅ Erfolgreich getestet | Datenprüfung |
| 495 | Mindestens 40 Lumis vom Typ Psyche | ✅ Erfolgreich getestet | Datenprüfung |
| 496 | Mindestens 40 Lumis vom Typ Chitin | 🟥 Fehlerhaft | Datenprüfung |
| 497 | Mindestens 40 Lumis vom Typ Fels | ✅ Erfolgreich getestet | Datenprüfung |
| 498 | Mindestens 40 Lumis vom Typ Spuk | ✅ Erfolgreich getestet | Datenprüfung |
| 499 | Mindestens 40 Lumis vom Typ Drache | 🟥 Fehlerhaft | Datenprüfung |
| 500 | Mindestens 40 Lumis vom Typ Schatten | ✅ Erfolgreich getestet | Datenprüfung |
| 501 | Mindestens 40 Lumis vom Typ Metall | ✅ Erfolgreich getestet | Datenprüfung |
| 502 | Mindestens 40 Lumis vom Typ Licht | ✅ Erfolgreich getestet | Datenprüfung |

## Typen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 503 | Neutral: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 504 | Neutral: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 505 | Glut: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 506 | Glut: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 507 | Flut: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 508 | Flut: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 509 | Flora: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 510 | Flora: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 511 | Blitz: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 512 | Blitz: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 513 | Frost: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 514 | Frost: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 515 | Kraft: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 516 | Kraft: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 517 | Gift: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 518 | Gift: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 519 | Erde: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 520 | Erde: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 521 | Wind: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 522 | Wind: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 523 | Psyche: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 524 | Psyche: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 525 | Chitin: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 526 | Chitin: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 527 | Fels: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 528 | Fels: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 529 | Spuk: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 530 | Spuk: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 531 | Drache: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 532 | Drache: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 533 | Schatten: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 534 | Schatten: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 535 | Metall: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 536 | Metall: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 537 | Licht: hat Schwächen | ✅ Erfolgreich getestet | Datenprüfung |
| 538 | Licht: hat Resistenzen oder Immunitäten | ✅ Erfolgreich getestet | Datenprüfung |
| 539 | Immunitäten vorhanden | ✅ Erfolgreich getestet | Datenprüfung |

## Attacken

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 540 | Neutral: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 541 | Neutral: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 542 | Neutral: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 543 | Neutral: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 544 | Glut: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 545 | Glut: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 546 | Glut: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 547 | Glut: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 548 | Flut: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 549 | Flut: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 550 | Flut: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 551 | Flut: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 552 | Flora: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 553 | Flora: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 554 | Flora: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 555 | Flora: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 556 | Blitz: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 557 | Blitz: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 558 | Blitz: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 559 | Blitz: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 560 | Frost: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 561 | Frost: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 562 | Frost: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 563 | Frost: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 564 | Kraft: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 565 | Kraft: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 566 | Kraft: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 567 | Kraft: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 568 | Gift: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 569 | Gift: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 570 | Gift: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 571 | Gift: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 572 | Erde: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 573 | Erde: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 574 | Erde: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 575 | Erde: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 576 | Wind: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 577 | Wind: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 578 | Wind: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 579 | Wind: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 580 | Psyche: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 581 | Psyche: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 582 | Psyche: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 583 | Psyche: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 584 | Chitin: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 585 | Chitin: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 586 | Chitin: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 587 | Chitin: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 588 | Fels: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 589 | Fels: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 590 | Fels: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 591 | Fels: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 592 | Spuk: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 593 | Spuk: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 594 | Spuk: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 595 | Spuk: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 596 | Drache: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 597 | Drache: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 598 | Drache: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 599 | Drache: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 600 | Schatten: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 601 | Schatten: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 602 | Schatten: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 603 | Schatten: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 604 | Metall: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 605 | Metall: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 606 | Metall: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 607 | Metall: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 608 | Licht: mindestens 12 Attacken | ✅ Erfolgreich getestet | Datenprüfung |
| 609 | Licht: physische Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 610 | Licht: spezielle Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 611 | Licht: Status- Attacke vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 612 | Mechanik Mehrfachtreffer vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 613 | Mechanik Flächeneffekt vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 614 | Mechanik Priorität vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 615 | Mechanik Rückstoß vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 616 | Mechanik Heilung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 617 | Mechanik Wetteränderung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 618 | Mechanik Terrainänderung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 619 | Mechanik Statusveränderung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 620 | Mechanik Eigene Werteveränderung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 621 | Mechanik Gegnerische Werteveränderung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 622 | Mechanik Schutz vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 623 | Mechanik Lebensentzug vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 624 | Mechanik Aufladen vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 625 | Mechanik Angriff mit Wechsel vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 626 | Mechanik Verwirrung vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 627 | Mechanik Fallen vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 628 | Mechanik Schilde vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |
| 629 | Mechanik Egelsamen vorhanden und im Kampf ausführbar | ✅ Erfolgreich getestet | Kampfsimulation |

## Fähigkeiten

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 630 | Neutral: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 631 | Glut: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 632 | Flut: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 633 | Flora: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 634 | Blitz: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 635 | Frost: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 636 | Kraft: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 637 | Gift: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 638 | Erde: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 639 | Wind: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 640 | Psyche: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 641 | Chitin: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 642 | Fels: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 643 | Spuk: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 644 | Drache: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 645 | Schatten: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 646 | Metall: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 647 | Licht: typenabhängige Fähigkeit bei wenig KP | ✅ Erfolgreich getestet | Datenprüfung |
| 648 | Fähigkeit „Urinstinkt“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 649 | Fähigkeit „Letzte Glut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 650 | Fähigkeit „Strömung“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 651 | Fähigkeit „Wildwuchs“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 652 | Fähigkeit „Überladung“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 653 | Fähigkeit „Eiseskälte“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 654 | Fähigkeit „Kampfgeist“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 655 | Fähigkeit „Giftdrüse“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 656 | Fähigkeit „Erdverbunden“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 657 | Fähigkeit „Aufwind“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 658 | Fähigkeit „Geistesfunke“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 659 | Fähigkeit „Schwarmtrieb“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 660 | Fähigkeit „Felsherz“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 661 | Fähigkeit „Seelenrest“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 662 | Fähigkeit „Drachenblut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 663 | Fähigkeit „Nachtseele“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 664 | Fähigkeit „Hitzestau“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 665 | Fähigkeit „Morgenstern“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 666 | Fähigkeit „Glutfänger“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 667 | Fähigkeit „Schwammhaut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 668 | Fähigkeit „Pflanzenfresser“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 669 | Fähigkeit „Erdungskabel“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 670 | Fähigkeit „Winterfell“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 671 | Fähigkeit „Federkörper“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 672 | Fähigkeit „Giftmagen“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 673 | Fähigkeit „Schwebeflug“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 674 | Fähigkeit „Windreiter“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 675 | Fähigkeit „Reines Herz“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 676 | Fähigkeit „Prismenhaut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 677 | Fähigkeit „Rostfraß“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 678 | Fähigkeit „Sonnenkind“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 679 | Fähigkeit „Regenmacher“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 680 | Fähigkeit „Schneeherz“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 681 | Fähigkeit „Sandatem“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 682 | Fähigkeit „Gewitterseele“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 683 | Fähigkeit „Sternenrufer“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 684 | Fähigkeit „Chlorolauf“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 685 | Fähigkeit „Flossenlauf“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 686 | Fähigkeit „Sandlauf“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 687 | Fähigkeit „Schneelauf“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 688 | Fähigkeit „Regentau“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 689 | Fähigkeit „Eisbad“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 690 | Fähigkeit „Nebelgestalt“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 691 | Fähigkeit „Stromquelle“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 692 | Fähigkeit „Blütenpfad“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 693 | Fähigkeit „Traumweber“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 694 | Fähigkeit „Geistertor“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 695 | Fähigkeit „Bedrohung“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 696 | Fähigkeit „Starrer Blick“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 697 | Fähigkeit „Kaltstart“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 698 | Fähigkeit „Glutkörper“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 699 | Fähigkeit „Statikfell“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 700 | Fähigkeit „Giftstacheln“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 701 | Fähigkeit „Sporenhaut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 702 | Fähigkeit „Dornenkleid“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 703 | Fähigkeit „Wachgeist“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 704 | Fähigkeit „Reinblut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 705 | Fähigkeit „Geschmeidig“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 706 | Fähigkeit „Dickfell“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 707 | Fähigkeit „Gelassenheit“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 708 | Fähigkeit „Panzerung“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 709 | Fähigkeit „Scharfblick“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 710 | Fähigkeit „Zähigkeit“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 711 | Fähigkeit „Typmeister“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 712 | Fähigkeit „Feinschliff“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 713 | Fähigkeit „Schuppenwall“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 714 | Fähigkeit „Steinschädel“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 715 | Fähigkeit „Anlauf“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 716 | Fähigkeit „Siegesrausch“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 717 | Fähigkeit „Seelenrausch“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 718 | Fähigkeit „Trotz“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 719 | Fähigkeit „Klarkörper“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 720 | Fähigkeit „Trommler“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 721 | Fähigkeit „Glücksgriff“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 722 | Fähigkeit „Leidenschaft“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 723 | Fähigkeit „Erneuerung“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 724 | Fähigkeit „Wellenbrecher“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 725 | Fähigkeit „Durchblick“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 726 | Fähigkeit „Teamgeist“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 727 | Fähigkeit „Heilaura“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 728 | Fähigkeit „Reinigung“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 729 | Fähigkeit „Spiegelhaut“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 730 | Fähigkeit „Spürnase“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 731 | Fähigkeit „Lockruf“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 732 | Fähigkeit „Lehrmeister“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 733 | Fähigkeit „Unbeirrt“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 734 | Fähigkeit „Fluchtwind“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 735 | Fähigkeit „Schelmenstreich“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 736 | Fähigkeit „Urkraft“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |
| 737 | Fähigkeit „Bollwerk“: Beschreibung, Wirkung und Träger | ✅ Erfolgreich getestet | Datenprüfung + Kampftest |

## Entwicklungen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 738 | Entwicklungsart Levelaufstieg kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 739 | Entwicklungsart Entwicklungssteine kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 740 | Entwicklungsart Freundschaft kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 741 | Entwicklungsart Tausch kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 742 | Entwicklungsart Tagsüber kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 743 | Entwicklungsart Nachts kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 744 | Entwicklungsart Wetter kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 745 | Entwicklungsart Bestimmte Orte kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 746 | Entwicklungsart Getragener Gegenstand kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 747 | Entwicklungsart Bestimmte Attacke kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 748 | Entwicklungsart Geschlecht kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 749 | Entwicklungsart Regionale Entwicklung kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 750 | Entwicklungsart Geheime Entwicklung kommt vor | ✅ Erfolgreich getestet | Datenprüfung + Regeltest |
| 751 | Verzweigte Entwicklungen | ✅ Erfolgreich getestet | Datenprüfung |
| 752 | Über 400 Entwicklungsfamilien | ✅ Erfolgreich getestet | Datenprüfung |
| 753 | Dreistufige Ketten vorhanden | ✅ Erfolgreich getestet | Datenprüfung |
| 754 | Entwicklung bestätigen oder abbrechen, mit Animation | 🟦 Bereits umgesetzt | im Browser gesehen, ohne eigene automatische Prüfung |

## Formen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 755 | Resonanzform (zeitweilige Verwandlung) vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 756 | Regionalform vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 757 | Alternative Form vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 758 | Elementform vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 759 | Zeitform vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 760 | Wetterform vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 761 | Bossform vorhanden, mit eigenen Werten | ✅ Erfolgreich getestet | Datenprüfung |
| 762 | Regionalformen in Grünmark | ✅ Erfolgreich getestet | Datenprüfung |
| 763 | Regionalformen in Korallia | ✅ Erfolgreich getestet | Datenprüfung |
| 764 | Regionalformen in Sandrakesh | ✅ Erfolgreich getestet | Datenprüfung |
| 765 | Regionalformen in Nordhjelm | ✅ Erfolgreich getestet | Datenprüfung |
| 766 | Regionalformen in Zentralis | ✅ Erfolgreich getestet | Datenprüfung |
| 767 | Schillernde Varianten entstehen | ✅ Erfolgreich getestet | Datenprüfung |

## Legendäre Lumis

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 768 | Ursylvan: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 769 | Ursylvan: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 770 | Moorgrimm: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 771 | Moorgrimm: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 772 | Sturmfalkar: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 773 | Sturmfalkar: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 774 | Glocknair: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 775 | Glocknair: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 776 | Maremora: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 777 | Maremora: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 778 | Kahurion: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 779 | Kahurion: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 780 | Tifunax: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 781 | Tifunax: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 782 | Perlantha: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 783 | Perlantha: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 784 | Solkhamon: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 785 | Solkhamon: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 786 | Anubaris: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 787 | Anubaris: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 788 | Dünenwyrm: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 789 | Dünenwyrm: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 790 | Djinnara: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 791 | Djinnara: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 792 | Fimbuldrak: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 793 | Fimbuldrak: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 794 | Nornavelle: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 795 | Nornavelle: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 796 | Jorgrund: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 797 | Jorgrund: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 798 | Fenrakel: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 799 | Fenrakel: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 800 | Zentraxis: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 801 | Zentraxis: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 802 | Voltarion: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 803 | Voltarion: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 804 | Kernmagnar: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 805 | Kernmagnar: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 806 | Smogbert: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 807 | Smogbert: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 808 | Aurelion: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 809 | Aurelion: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 810 | Nihilith: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 811 | Nihilith: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 812 | Chronaris: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 813 | Chronaris: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 814 | Mimoselle: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 815 | Mimoselle: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 816 | Traumtaps: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 817 | Traumtaps: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 818 | Korallux: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 819 | Korallux: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 820 | Scherbengeist: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 821 | Scherbengeist: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 822 | Umkehrix: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 823 | Umkehrix: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 824 | Sekundus: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 825 | Sekundus: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |
| 826 | Primaro: eigener Fundort mit Begegnungspunkt | ✅ Erfolgreich getestet | Datenprüfung |
| 827 | Primaro: eigene Geschichte und Voraussetzung | ✅ Erfolgreich getestet | Datenprüfung |

## Fangsystem

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 828 | Prisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 829 | Glanzprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 830 | Königsprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 831 | Urprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 832 | Nachtprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 833 | Morgenprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 834 | Tauchprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 835 | Netzprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 836 | Eilprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 837 | Geduldsprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 838 | Sammlerprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 839 | Nestprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 840 | Wetterprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 841 | Schwerprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 842 | Traumprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 843 | Freundschaftsprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 844 | Heilprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 845 | Grünmark-Prisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 846 | Korallia-Prisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 847 | Sandrakesh-Prisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 848 | Nordhjelm-Prisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 849 | Zentralis-Prisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 850 | Legendenprisma: Fangbonus wirkt | ✅ Erfolgreich getestet | Datenprüfung |
| 851 | Fang über die Oberfläche landet in der Sammlung | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |

## Inventar

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 852 | Kategorie „fang“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 853 | Kategorie „heil“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 854 | Kategorie „entwicklung“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 855 | Kategorie „schluessel“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 856 | Kategorie „kampf“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 857 | Kategorie „zucht“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 858 | Kategorie „spezial“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 859 | Kategorie „reise“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 860 | Kategorie „sammel“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 861 | Kategorie „schatz“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 862 | Kategorie „lehre“ enthält Gegenstände mit Beschreibung | ✅ Erfolgreich getestet | Datenprüfung |
| 863 | Über 200 Gegenstände | ✅ Erfolgreich getestet | Datenprüfung |

## Wirtschaft

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 864 | Grünmark: eigenes Warenangebot | ✅ Erfolgreich getestet | Datenprüfung |
| 865 | Grünmark: Preise liegen in fairen Grenzen | ✅ Erfolgreich getestet | Datenprüfung |
| 866 | Korallia: eigenes Warenangebot | ✅ Erfolgreich getestet | Datenprüfung |
| 867 | Korallia: Preise liegen in fairen Grenzen | ✅ Erfolgreich getestet | Datenprüfung |
| 868 | Sandrakesh: eigenes Warenangebot | ✅ Erfolgreich getestet | Datenprüfung |
| 869 | Sandrakesh: Preise liegen in fairen Grenzen | ✅ Erfolgreich getestet | Datenprüfung |
| 870 | Nordhjelm: eigenes Warenangebot | ✅ Erfolgreich getestet | Datenprüfung |
| 871 | Nordhjelm: Preise liegen in fairen Grenzen | ✅ Erfolgreich getestet | Datenprüfung |
| 872 | Zentralis: eigenes Warenangebot | ✅ Erfolgreich getestet | Datenprüfung |
| 873 | Zentralis: Preise liegen in fairen Grenzen | ✅ Erfolgreich getestet | Datenprüfung |
| 874 | Kaufen und Verkaufen bucht Geld, Ware und Verlauf | ✅ Erfolgreich getestet | Regeltest |
| 875 | Schlüsselgegenstände sind unverkäuflich | ✅ Erfolgreich getestet | Datenprüfung |

## Trainer

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 876 | Trainerklasse „Knirps“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 877 | Trainerklasse „Göre“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 878 | Trainerklasse „Käfersammler“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 879 | Trainerklasse „Wanderer“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 880 | Trainerklasse „Fischer“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 881 | Trainerklasse „Forscherin“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 882 | Trainerklasse „Schwimmerin“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 883 | Trainerklasse „Rangerin“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 884 | Trainerklasse „Kampfkünstler“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 885 | Trainerklasse „Vogelfreund“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 886 | Trainerklasse „Medium“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 887 | Trainerklasse „Mechaniker“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 888 | Trainerklasse „Gärtnerin“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 889 | Trainerklasse „Gentleman“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 890 | Trainerklasse „Drachenbändiger“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 891 | Trainerklasse „Eiskunstläuferin“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 892 | Trainerklasse „Nomade“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 893 | Trainerklasse „Ass-Trainerin“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 894 | Trainerklasse „Veteran“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 895 | Trainerklasse „Zwillinge“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 896 | Trainerklasse „Punk“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 897 | Trainerklasse „Ruinenforscher“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 898 | Trainerklasse „Agent der Stille“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |
| 899 | Trainerklasse „Vorstand der Stille“: Aussehen, Texte und Lohn | ✅ Erfolgreich getestet | Datenprüfung |

## Arenen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 900 | Grünmark, 1. Orden: Mirabell mit Team vom Typ Flora | ✅ Erfolgreich getestet | Datenprüfung |
| 901 | Grünmark, Blattorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 902 | Grünmark, 2. Orden: Kuno mit Team vom Typ Chitin | ✅ Erfolgreich getestet | Datenprüfung |
| 903 | Grünmark, Waldorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 904 | Grünmark, 3. Orden: Glorina mit Team vom Typ Neutral | ✅ Erfolgreich getestet | Datenprüfung |
| 905 | Grünmark, Glockenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 906 | Grünmark, 4. Orden: Bertold mit Team vom Typ Fels | ✅ Erfolgreich getestet | Datenprüfung |
| 907 | Grünmark, Rotfelsorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 908 | Grünmark, 5. Orden: Undine mit Team vom Typ Flut | ✅ Erfolgreich getestet | Datenprüfung |
| 909 | Grünmark, Spiegelorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 910 | Grünmark, 6. Orden: Falk mit Team vom Typ Wind | ✅ Erfolgreich getestet | Datenprüfung |
| 911 | Grünmark, Schwingenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 912 | Grünmark, 7. Orden: Morwen mit Team vom Typ Gift | ✅ Erfolgreich getestet | Datenprüfung |
| 913 | Grünmark, Moororden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 914 | Grünmark, 8. Orden: Hagen mit Team vom Typ Kraft | ✅ Erfolgreich getestet | Datenprüfung |
| 915 | Grünmark, Wehrorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 916 | Korallia, 1. Orden: Kailani mit Team vom Typ Flut | ✅ Erfolgreich getestet | Datenprüfung |
| 917 | Korallia, Wellenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 918 | Korallia, 2. Orden: Tamo mit Team vom Typ Chitin | ✅ Erfolgreich getestet | Datenprüfung |
| 919 | Korallia, Perlenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 920 | Korallia, 3. Orden: Rosalinda mit Team vom Typ Licht | ✅ Erfolgreich getestet | Datenprüfung |
| 921 | Korallia, Blütenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 922 | Korallia, 4. Orden: Dr. Nereus mit Team vom Typ Blitz | ✅ Erfolgreich getestet | Datenprüfung |
| 923 | Korallia, Pulsorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 924 | Korallia, 5. Orden: Pele-Ana mit Team vom Typ Glut | ✅ Erfolgreich getestet | Datenprüfung |
| 925 | Korallia, Kraterorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 926 | Korallia, 6. Orden: Bayou mit Team vom Typ Gift | ✅ Erfolgreich getestet | Datenprüfung |
| 927 | Korallia, Mangrovenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 928 | Korallia, 7. Orden: Skylla mit Team vom Typ Wind | ✅ Erfolgreich getestet | Datenprüfung |
| 929 | Korallia, Sturmorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 930 | Korallia, 8. Orden: König Nautilus mit Team vom Typ Drache | ✅ Erfolgreich getestet | Datenprüfung |
| 931 | Korallia, Tiefenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 932 | Sandrakesh, 1. Orden: Nuri mit Team vom Typ Erde | ✅ Erfolgreich getestet | Datenprüfung |
| 933 | Sandrakesh, Dünenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 934 | Sandrakesh, 2. Orden: Schahira mit Team vom Typ Schatten | ✅ Erfolgreich getestet | Datenprüfung |
| 935 | Sandrakesh, Schleierorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 936 | Sandrakesh, 3. Orden: Goldhand mit Team vom Typ Metall | ✅ Erfolgreich getestet | Datenprüfung |
| 937 | Sandrakesh, Basarorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 938 | Sandrakesh, 4. Orden: Lehmmutter Tara mit Team vom Typ Fels | ✅ Erfolgreich getestet | Datenprüfung |
| 939 | Sandrakesh, Tonorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 940 | Sandrakesh, 5. Orden: Prof. Osir mit Team vom Typ Psyche | ✅ Erfolgreich getestet | Datenprüfung |
| 941 | Sandrakesh, Kartuschenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 942 | Sandrakesh, 6. Orden: Grub mit Team vom Typ Kraft | ✅ Erfolgreich getestet | Datenprüfung |
| 943 | Sandrakesh, Tiefenorden der Feste: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 944 | Sandrakesh, 7. Orden: Vitra mit Team vom Typ Glut | ✅ Erfolgreich getestet | Datenprüfung |
| 945 | Sandrakesh, Glasorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 946 | Sandrakesh, 8. Orden: Astra mit Team vom Typ Licht | ✅ Erfolgreich getestet | Datenprüfung |
| 947 | Sandrakesh, Sternenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 948 | Nordhjelm, 1. Orden: Sigrun mit Team vom Typ Flut | ✅ Erfolgreich getestet | Datenprüfung |
| 949 | Nordhjelm, Fjordorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 950 | Nordhjelm, 2. Orden: Ulf mit Team vom Typ Schatten | ✅ Erfolgreich getestet | Datenprüfung |
| 951 | Nordhjelm, Wolfsorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 952 | Nordhjelm, 3. Orden: Runa mit Team vom Typ Psyche | ✅ Erfolgreich getestet | Datenprüfung |
| 953 | Nordhjelm, Runenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 954 | Nordhjelm, 4. Orden: Prinz Isbrand mit Team vom Typ Frost | ✅ Erfolgreich getestet | Datenprüfung |
| 955 | Nordhjelm, Eisorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 956 | Nordhjelm, 5. Orden: Yeti-Greta mit Team vom Typ Fels | ✅ Erfolgreich getestet | Datenprüfung |
| 957 | Nordhjelm, Gletscherorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 958 | Nordhjelm, 6. Orden: Saunameister Odd mit Team vom Typ Glut | ✅ Erfolgreich getestet | Datenprüfung |
| 959 | Nordhjelm, Dampforden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 960 | Nordhjelm, 7. Orden: Dr. Aurora mit Team vom Typ Blitz | ✅ Erfolgreich getestet | Datenprüfung |
| 961 | Nordhjelm, Nordlichtorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 962 | Nordhjelm, 8. Orden: Kristalla mit Team vom Typ Metall | ✅ Erfolgreich getestet | Datenprüfung |
| 963 | Nordhjelm, Kristallorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 964 | Zentralis, 1. Orden: Rosti mit Team vom Typ Metall | ✅ Erfolgreich getestet | Datenprüfung |
| 965 | Zentralis, Schmiedeorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 966 | Zentralis, 2. Orden: DJ Volta mit Team vom Typ Blitz | ✅ Erfolgreich getestet | Datenprüfung |
| 967 | Zentralis, Neonorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 968 | Zentralis, 3. Orden: Haldenhans mit Team vom Typ Gift | ✅ Erfolgreich getestet | Datenprüfung |
| 969 | Zentralis, Haldenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 970 | Zentralis, 4. Orden: Rektorin Weiß mit Team vom Typ Psyche | ✅ Erfolgreich getestet | Datenprüfung |
| 971 | Zentralis, Diplomorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 972 | Zentralis, 5. Orden: Boiler-Bob mit Team vom Typ Glut | ✅ Erfolgreich getestet | Datenprüfung |
| 973 | Zentralis, Kesselorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 974 | Zentralis, 6. Orden: Ratte mit Team vom Typ Schatten | ✅ Erfolgreich getestet | Datenprüfung |
| 975 | Zentralis, Schattenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 976 | Zentralis, 7. Orden: Architektin Linde mit Team vom Typ Flora | ✅ Erfolgreich getestet | Datenprüfung |
| 977 | Zentralis, Gartenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |
| 978 | Zentralis, 8. Orden: Ikarus mit Team vom Typ Wind | ✅ Erfolgreich getestet | Datenprüfung |
| 979 | Zentralis, Wolkenorden: Arena mit Schalterrätsel begehbar | ✅ Erfolgreich getestet | Datenprüfung |

## Liga

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 980 | Grünmark: Top Vier Platz 1 (Wurzel-Oda) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 981 | Grünmark: Top Vier Platz 2 (Ritter Emmerich) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 982 | Grünmark: Top Vier Platz 3 (Irrlicht-Ina) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 983 | Grünmark: Top Vier Platz 4 (Meister Albrecht) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 984 | Grünmark: Champion Leonore besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 985 | Korallia: Top Vier Platz 1 (Lotsin Mara) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 986 | Korallia: Top Vier Platz 2 (Tiki) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 987 | Korallia: Top Vier Platz 3 (Feuertänzer Rafa) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 988 | Korallia: Top Vier Platz 4 (Orchidea) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 989 | Korallia: Champion Käpt’n Moa besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 990 | Sandrakesh: Top Vier Platz 1 (Skarabos) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 991 | Sandrakesh: Top Vier Platz 2 (Wesirin Leila) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 992 | Sandrakesh: Top Vier Platz 3 (Sandkönig Khem) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 993 | Sandrakesh: Top Vier Platz 4 (Fata) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 994 | Sandrakesh: Champion Sultana Zahra besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 995 | Nordhjelm: Top Vier Platz 1 (Skalde Bragi) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 996 | Nordhjelm: Top Vier Platz 2 (Frostmutter) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 997 | Nordhjelm: Top Vier Platz 3 (Jarl Thorgrim) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 998 | Nordhjelm: Top Vier Platz 4 (Völva Ylva) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 999 | Nordhjelm: Champion Eiskönig Halvar besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1000 | Zentralis: Top Vier Platz 1 (KI-Meister Null-Eins) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1001 | Zentralis: Top Vier Platz 2 (Diva Celeste) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1002 | Zentralis: Top Vier Platz 3 (General Stern) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1003 | Zentralis: Top Vier Platz 4 (Nyx) besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1004 | Zentralis: Champion Ferdinand besetzt | ✅ Erfolgreich getestet | Datenprüfung |
| 1005 | Ranglisten gegen andere Menschen | ⬜ Noch offen | Einzelspieler: Ranglisten laufen gegen Computerfiguren |

## Hauptgeschichte

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1006 | Abschnitt 1 „Ein Morgen in Tauheim“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1007 | Abschnitt 2 „Der stumme Müller“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1008 | Abschnitt 3 „Orden 1: Birkenfurt“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1009 | Abschnitt 4 „Orden 2: Moosgrund“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1010 | Abschnitt 5 „Der Junge ohne Lied“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1011 | Abschnitt 6 „Orden 3: Glockenau“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1012 | Abschnitt 7 „Die hundertunderste Glocke“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1013 | Abschnitt 8 „Orden 4: Steinbruch“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1014 | Abschnitt 9 „Orden 5: Seeblick“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1015 | Abschnitt 10 „Kräftemessen am See“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1016 | Abschnitt 11 „Orden 6: Fachwerk“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1017 | Abschnitt 12 „Das Stille Archiv“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1018 | Abschnitt 13 „Orden 7: Nebelmoor“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1019 | Abschnitt 14 „Orden 8: Hochwacht“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1020 | Abschnitt 15 „Die Grünmark-Liga“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1021 | Abschnitt 16 „Ein Brief über das Meer“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1022 | Abschnitt 17 „Ankunft im Archipel“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1023 | Abschnitt 18 „Orden 1: Muschelbucht“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1024 | Abschnitt 19 „Orden 2: Palmira“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1025 | Abschnitt 20 „Orden 3: Riffstadt“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1026 | Abschnitt 21 „Das verstummte Riff“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1027 | Abschnitt 22 „Orden 4: Kahuna“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1028 | Abschnitt 23 „Orden 5: Mangrova“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1029 | Abschnitt 24 „Das Geisterschiff“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1030 | Abschnitt 25 „Orden 6: Sturmkap“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1031 | Abschnitt 26 „Orden 7: Atlantea“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1032 | Abschnitt 27 „Orden 8: Perlhafen“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1033 | Abschnitt 28 „Die Korallen-Liga“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1034 | Abschnitt 29 „Ein altes Foto“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1035 | Abschnitt 30 „Wo der Sand schweigt“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1036 | Abschnitt 31 „Orden 1: Dünenrast“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1037 | Abschnitt 32 „Orden 2: Basarabad“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1038 | Abschnitt 33 „Orden 3: Tonkrug“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1039 | Abschnitt 34 „Orden 4: Ruinas“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1040 | Abschnitt 35 „Orden 5: Tiefenfeste“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1041 | Abschnitt 36 „Im Grab der Könige“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1042 | Abschnitt 37 „Bohrturm Null“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1043 | Abschnitt 38 „Orden 6: Glasbrand“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1044 | Abschnitt 39 „Orden 7: Sternwarte“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1045 | Abschnitt 40 „Orden 8: Mondsenke“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1046 | Abschnitt 41 „Die Sonnen-Liga“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1047 | Abschnitt 42 „Der Himmel singt nicht mehr“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1048 | Abschnitt 43 „Orden 1: Kiefernwacht“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1049 | Abschnitt 44 „Orden 2: Runenstein“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1050 | Abschnitt 45 „Die Rune des Einen“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1051 | Abschnitt 46 „Orden 3: Schneeburg“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1052 | Abschnitt 47 „Orden 4: Gletschertor“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1053 | Abschnitt 48 „Orden 5: Dampfgrund“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1054 | Abschnitt 49 „Orden 6: Polarstation 7“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1055 | Abschnitt 50 „Orden 7: Frosthöhl“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1056 | Abschnitt 51 „Die Orgel im Eis“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1057 | Abschnitt 52 „Orden 8: Sturmspitze“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1058 | Abschnitt 53 „Die Eis-Liga“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1059 | Abschnitt 54 „Das Herz der Welt“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1060 | Abschnitt 55 „Orden 1: Schlotheim“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1061 | Abschnitt 56 „Orden 2: Neonia“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1062 | Abschnitt 57 „Orden 3: Kupferfeld“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1063 | Abschnitt 58 „Orden 4: Akademia“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1064 | Abschnitt 59 „Akte Nihilith“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1065 | Abschnitt 60 „Orden 5: Dampfkessel“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1066 | Abschnitt 61 „Orden 6: Untergrund“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1067 | Abschnitt 62 „Orden 7: Gartenring“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1068 | Abschnitt 63 „Turm der Stille“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1069 | Abschnitt 64 „Orden 8: Himmelsturm“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1070 | Abschnitt 65 „Die Welten-Liga“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1071 | Abschnitt 66 „Fünf Siegel“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1072 | Abschnitt 67 „Im Herzen des Nichts“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1073 | Abschnitt 68 „Heimkehr“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1074 | Abschnitt 69 „Die Kampfzone ruft“ ist spielbar | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1075 | Abschnitt 70 „Weltmeisterschaft“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1076 | Abschnitt 71 „Ein Duett“ ist spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |

## Nebenmissionen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1077 | „Runenscherbe gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1078 | „Der Ruf von Tauheim“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1079 | „Rätsel aus Birkenfurt“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1080 | „Freunde vom Typ Blitz“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1081 | „Feldstudie Route 2“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1082 | „Verschollen: Birkenstollen“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1083 | „Ein Voltmauzi für Glockenau“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1084 | „Quarzsplitter gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1085 | „Der Ruf von Steinbruch“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1086 | „Rätsel aus Steinbruch“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1087 | „Freunde vom Typ Glut“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1088 | „Feldstudie Route 5“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1089 | „Verschollen: Rotfelsmine“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1090 | „Ein Voltmauzi für Fachwerk“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1091 | „Runenscherbe gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1092 | „Der Ruf von Nebelmoor“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1093 | „Rätsel aus Hochwacht“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1094 | „Freunde vom Typ Metall“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1095 | „Feldstudie Route 9“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1096 | „Verschollen: Rotfelsmine“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1097 | „Der Ruf von Port Lagune“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1098 | „Rätsel aus Port Lagune“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1099 | „Freunde vom Typ Erde“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1100 | „Feldstudie Route 13“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1101 | „Verschollen: Tropfgrotte“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1102 | „Ein Flaumzwitschi für Palmira“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1103 | „Quarzsplitter gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1104 | „Der Ruf von Riffstadt“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1105 | „Rätsel aus Kahuna“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1106 | „Freunde vom Typ Frost“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1107 | „Feldstudie Route 17“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1108 | „Verschollen: Kahu-Schlot“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1109 | „Ein Böendraki für Sturmkap“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1110 | „Mondfeder gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1111 | „Der Ruf von Atlantea“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1112 | „Rätsel aus Atlantea“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1113 | „Freunde vom Typ Blitz“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1114 | „Feldstudie Route 20“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1115 | „Verschollen: Kahu-Schlot“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1116 | „Ein Funkelaquilor für Korallenthron“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1117 | „Rätsel aus Oasis Nur“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1118 | „Freunde vom Typ Schatten“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1119 | „Feldstudie Route 25“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1120 | „Verschollen: Rote Klamm“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1121 | „Ein Blechpieksi für Basarabad“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1122 | „Runenscherbe gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1123 | „Der Ruf von Tonkrug“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1124 | „Rätsel aus Tonkrug“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1125 | „Freunde vom Typ Spuk“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1126 | „Feldstudie Route 28“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1127 | „Verschollen: Königsgräber“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1128 | „Ein Schimmerzischi für Tiefenfeste“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1129 | „Wüstenrose gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1130 | „Der Ruf von Glasbrand“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1131 | „Rätsel aus Sternwarte“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1132 | „Freunde vom Typ Erde“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1133 | „Feldstudie Route 32“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1134 | „Verschollen: Königsgräber“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1135 | „Ein Dunkelmauzi für Sonnenthron“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1136 | „Runenscherbe gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1137 | „Freunde vom Typ Flut“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1138 | „Feldstudie Route 37“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1139 | „Verschollen: Dunkelwaldhöhle“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1140 | „Ein Funkfohli für Kiefernwacht“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1141 | „Heilkraut gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1142 | „Der Ruf von Runenstein“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1143 | „Rätsel aus Schneeburg“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1144 | „Freunde vom Typ Frost“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1145 | „Feldstudie Route 40“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1146 | „Verschollen: Dunkelwaldhöhle“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1147 | „Ein Grabzahni für Dampfgrund“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1148 | „Runenscherbe gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1149 | „Der Ruf von Polarstation 7“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1150 | „Rätsel aus Polarstation 7“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1151 | „Freunde vom Typ Flora“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1152 | „Feldstudie Route 43“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1153 | „Verschollen: Gletscherlabyrinth“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1154 | „Ein Wuchtflatti für Sturmspitze“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1155 | „Eisblume gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1156 | „Der Ruf von Eisthron“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1157 | „Feldstudie Route 49“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1158 | „Verschollen: Alte U-Bahn“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1159 | „Ein Traumklicki für Schlotheim“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1160 | „Glutharz gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1161 | „Der Ruf von Neonia“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1162 | „Rätsel aus Neonia“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1163 | „Freunde vom Typ Blitz“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1164 | „Feldstudie Route 51“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1165 | „Verschollen: Alte U-Bahn“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1166 | „Ein Zirpkristar für Akademia“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1167 | „Heilkraut gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1168 | „Der Ruf von Dampfkessel“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1169 | „Rätsel aus Untergrund“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1170 | „Freunde vom Typ Psyche“ (Stadtmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1171 | „Feldstudie Route 55“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1172 | „Verschollen: Weltkern-Schacht“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1173 | „Ein Mooswebi für Himmelsturm“ (Kreaturenauftrag): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1174 | „Quarzsplitter gesucht“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1175 | „Der Ruf von Weltenthron“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1176 | „Rätsel aus Weltenthron“ (Rätsel): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1177 | „Laternen im Nebel“ (Inselmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1178 | „Schildkrötenpost“ (Inselmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1179 | „Fels ohne Boden“ (Inselmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1180 | „Gesang der Walinsel“ (Inselmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1181 | „Schatz der Schrottinsel“ (Inselmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1182 | „Die Lichtung ohne Namen“ (Geheimmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1183 | „Schmugglerware“ (Geheimmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1184 | „Fata Morgana“ (Geheimmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1185 | „Wo der Schnee nicht fällt“ (Geheimmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1186 | „Gärten über der Stadt“ (Geheimmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1187 | „Der Wald ruft“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1188 | „Herzschlag der See“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1189 | „Kind der Sonne“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1190 | „Der erste Winter“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1191 | „Uhrwerk der Welt“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1192 | „Platz am Feuer“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1193 | „Wenn der Kahu träumt“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1194 | „Das Gewicht des Herzens“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1195 | „Der dritte Faden“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1196 | „Endlich gesehen“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1197 | „Das zurückgekehrte Licht“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1198 | „Geschenkte Zeit“ (Legendäre Mission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1199 | „Neues Leben“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1200 | „Der große Fang“ (Sammelmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1201 | „Einmal um die Welt“ (Suchmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1202 | „Verwandlungskünstler“ (Forschungsmission): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1203 | „Publikumsliebling“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |
| 1204 | „Hundert Siege“ (Trainerherausforderung): Ziel, Auftraggeber und Belohnung | ✅ Erfolgreich getestet | Datenprüfung |

## Erfolge und Sammlungen

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1205 | Erfolg „Erste Freunde“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1206 | Erfolg „Sammlerherz“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1207 | Erfolg „Lumi-Kenner“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1208 | Erfolg „Archivar“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1209 | Erfolg „Lebendes Lexikon“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1210 | Erfolg „Meister aller Lumis“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1211 | Erfolg „Neugierig“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1212 | Erfolg „Wachsam“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1213 | Erfolg „Allsehend“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1214 | Erfolg „Glückstag“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1215 | Erfolg „Funkeljäger“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1216 | Erfolg „Regenbogenfänger“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1217 | Erfolg „Formenforscher“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1218 | Erfolg „Gestaltwandler“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1219 | Erfolg „Meister der Formen“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1220 | Erfolg „Urzeitwecker“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1221 | Erfolg „Paläontologe“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1222 | Erfolg „Aufwärmen“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1223 | Erfolg „Kampferprobt“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1224 | Erfolg „Unaufhaltsam“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1225 | Erfolg „Legende“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1226 | Erfolg „Herausforderer“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1227 | Erfolg „Trainerschreck“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1228 | Erfolg „Unbesiegt“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1229 | Erfolg „Turmbesteiger“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1230 | Erfolg „Turmherr“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1231 | Erfolg „Turmkönig“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1232 | Erfolg „Pokalsammler“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1233 | Erfolg „Seriensieger“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1234 | Erfolg „Punktlandung“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1235 | Erfolg „Scharfschütze“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1236 | Erfolg „Bosskämpfer“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1237 | Erfolg „Titanenbezwinger“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1238 | Erfolg „Im Einklang“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1239 | Erfolg „Perfekte Harmonie“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1240 | Erfolg „Spaziergänger“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1241 | Erfolg „Wanderer“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1242 | Erfolg „Weltenbummler“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1243 | Erfolg „Marathon“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1244 | Erfolg „Entdecker“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1245 | Erfolg „Kartograf“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1246 | Erfolg „Kennt jeden Stein“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1247 | Erfolg „Petri Heil“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1248 | Erfolg „Angelkönig“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1249 | Erfolg „Ein guter Anfang“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1250 | Erfolg „Stammgast“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1251 | Erfolg „Zuhause in Lumoria“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1252 | Erfolg „Sparschwein“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1253 | Erfolg „Goldesel“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1254 | Erfolg „Millionär“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1255 | Erfolg „Brutpflege“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1256 | Erfolg „Kinderstube“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1257 | Erfolg „Zuchtmeister“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1258 | Erfolg „Verwandlung“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1259 | Erfolg „Metamorphose“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1260 | Erfolg „Meister des Wandels“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1261 | Erfolg „Beste Freunde“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1262 | Erfolg „Rampenlicht“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1263 | Erfolg „Superstar“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1264 | Erfolg „Hilfsbereit“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1265 | Erfolg „Problemlöser“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1266 | Erfolg „Held aller Orte“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1267 | Erfolg „Laborassistent“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1268 | Erfolg „Forscher“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1269 | Erfolg „Doktor der Lumologie“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1270 | Erfolg „Das Lied und die Stille“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1271 | Erfolg „Weltmeister“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1272 | Erfolg „Alle Orden: Grünmark“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1273 | Erfolg „Champion: Grünmark“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1274 | Erfolg „Dex-Meister: Grünmark“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1275 | Erfolg „Alle Orden: Korallia“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1276 | Erfolg „Champion: Korallia“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1277 | Erfolg „Dex-Meister: Korallia“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1278 | Erfolg „Alle Orden: Sandrakesh“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1279 | Erfolg „Champion: Sandrakesh“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1280 | Erfolg „Dex-Meister: Sandrakesh“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1281 | Erfolg „Alle Orden: Nordhjelm“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1282 | Erfolg „Champion: Nordhjelm“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1283 | Erfolg „Dex-Meister: Nordhjelm“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1284 | Erfolg „Alle Orden: Zentralis“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1285 | Erfolg „Champion: Zentralis“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1286 | Erfolg „Dex-Meister: Zentralis“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1287 | Erfolg „Freund des Typs Neutral“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1288 | Erfolg „Freund des Typs Glut“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1289 | Erfolg „Freund des Typs Flut“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1290 | Erfolg „Freund des Typs Flora“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1291 | Erfolg „Freund des Typs Blitz“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1292 | Erfolg „Freund des Typs Frost“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1293 | Erfolg „Freund des Typs Kraft“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1294 | Erfolg „Freund des Typs Gift“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1295 | Erfolg „Freund des Typs Erde“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1296 | Erfolg „Freund des Typs Wind“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1297 | Erfolg „Freund des Typs Psyche“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1298 | Erfolg „Freund des Typs Chitin“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1299 | Erfolg „Freund des Typs Fels“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1300 | Erfolg „Freund des Typs Spuk“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1301 | Erfolg „Freund des Typs Drache“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1302 | Erfolg „Freund des Typs Schatten“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1303 | Erfolg „Freund des Typs Metall“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1304 | Erfolg „Freund des Typs Licht“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1305 | Erfolg „Freund des Lärms“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1306 | Erfolg „Feuerwerker“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1307 | Erfolg „Dreimal gestreichelt“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1308 | Erfolg „Nachteule“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1309 | Erfolg „Lieber lebendig“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1310 | Erfolg „Liebe auf den ersten Wurf“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1311 | Erfolg „Jenseits der Karte“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |
| 1312 | Erfolg „Alles fürs Team“: messbar und anfangs offen | ✅ Erfolgreich getestet | Datenprüfung |

## Musik und Klang

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1313 | Eigenes Musikstück „Lied der ersten Stimme“ (titel) | ✅ Erfolgreich getestet | Datenprüfung |
| 1314 | Eigenes Musikstück „Morgentau“ (dorf) | ✅ Erfolgreich getestet | Datenprüfung |
| 1315 | Eigenes Musikstück „Hundert Glocken“ (stadt) | ✅ Erfolgreich getestet | Datenprüfung |
| 1316 | Eigenes Musikstück „Warme Hände“ (heilzentrum) | ✅ Erfolgreich getestet | Datenprüfung |
| 1317 | Eigenes Musikstück „Neugier“ (labor) | ✅ Erfolgreich getestet | Datenprüfung |
| 1318 | Eigenes Musikstück „Der Weg beginnt“ (route) | ✅ Erfolgreich getestet | Datenprüfung |
| 1319 | Eigenes Musikstück „Unter Wipfeln“ (route_wald) | ✅ Erfolgreich getestet | Datenprüfung |
| 1320 | Eigenes Musikstück „Salzwind“ (route_kueste) | ✅ Erfolgreich getestet | Datenprüfung |
| 1321 | Eigenes Musikstück „Karawane“ (route_wueste) | ✅ Erfolgreich getestet | Datenprüfung |
| 1322 | Eigenes Musikstück „Polarlicht“ (route_schnee) | ✅ Erfolgreich getestet | Datenprüfung |
| 1323 | Eigenes Musikstück „Tropfen im Dunkel“ (hoehle) | ✅ Erfolgreich getestet | Datenprüfung |
| 1324 | Eigenes Musikstück „Schwerelos“ (wasser) | ✅ Erfolgreich getestet | Datenprüfung |
| 1325 | Eigenes Musikstück „Verborgene Lichtung“ (geheim) | ✅ Erfolgreich getestet | Datenprüfung |
| 1326 | Eigenes Musikstück „Atem der Uralten“ (legende) | ✅ Erfolgreich getestet | Datenprüfung |
| 1327 | Eigenes Musikstück „Masken“ (versteck) | ✅ Erfolgreich getestet | Datenprüfung |
| 1328 | Eigenes Musikstück „Rückwärts tropfende Zeit“ (null) | ✅ Erfolgreich getestet | Datenprüfung |
| 1329 | Eigenes Musikstück „Wilde Begegnung“ (kampf) | ✅ Erfolgreich getestet | Datenprüfung |
| 1330 | Eigenes Musikstück „Auge in Auge“ (trainer) | ✅ Erfolgreich getestet | Datenprüfung |
| 1331 | Eigenes Musikstück „Halle der Orden“ (arena) | ✅ Erfolgreich getestet | Datenprüfung |
| 1332 | Eigenes Musikstück „Der Orden ruft“ (leiter) | ✅ Erfolgreich getestet | Datenprüfung |
| 1333 | Eigenes Musikstück „Die Stille kommt“ (boss) | ✅ Erfolgreich getestet | Datenprüfung |
| 1334 | Eigenes Musikstück „Urkraft“ (legendkampf) | ✅ Erfolgreich getestet | Datenprüfung |
| 1335 | Eigenes Musikstück „Thronsaal“ (liga) | ✅ Erfolgreich getestet | Datenprüfung |
| 1336 | Eigenes Musikstück „Krone der Welten“ (champion) | ✅ Erfolgreich getestet | Datenprüfung |
| 1337 | Eigenes Musikstück „Das Lied und die Stille“ (finale) | ✅ Erfolgreich getestet | Datenprüfung |
| 1338 | Eigenes Musikstück „Geschafft!“ (sieg) | ✅ Erfolgreich getestet | Datenprüfung |
| 1339 | Eigenes Musikstück „Verwandlung“ (entwicklung) | ✅ Erfolgreich getestet | Datenprüfung |
| 1340 | Eigenes Musikstück „Azur“ (endgame) | ✅ Erfolgreich getestet | Datenprüfung |
| 1341 | Fanggeräusche | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1342 | Entwicklungsklang | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1343 | Menüklänge | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1344 | Kampfklänge | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1345 | Schritte | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1346 | Wind, Regen und Wasser | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1347 | Rufe der Lumis | 🟦 Bereits umgesetzt | wird im Browser erzeugt; Klang nicht maschinell bewertbar |
| 1348 | Musik, Effekte und Umgebung getrennt regelbar | ✅ Erfolgreich getestet | Datenprüfung |

## Kampfsystem

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1349 | Kampfart „wild“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1350 | Kampfart „wild“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1351 | Kampfart „wild“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1352 | Kampfart „trainer“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1353 | Kampfart „trainer“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1354 | Kampfart „trainer“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1355 | Kampfart „arena“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1356 | Kampfart „arena“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1357 | Kampfart „arena“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1358 | Kampfart „liga“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1359 | Kampfart „liga“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1360 | Kampfart „liga“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1361 | Kampfart „boss“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1362 | Kampfart „boss“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1363 | Kampfart „boss“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1364 | Kampfart „turnier“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1365 | Kampfart „turnier“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1366 | Kampfart „turnier“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1367 | Kampfart „spezial“ 1 gegen 1 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1368 | Kampfart „spezial“ 2 gegen 2 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1369 | Kampfart „spezial“ 3 gegen 3 endet regelgerecht | ✅ Erfolgreich getestet | Kampfsimulation |
| 1370 | Kampf bei Wetter „regen“ in der Oberfläche | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1371 | Kampf bei Wetter „sonne“ in der Oberfläche | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1372 | Kampf bei Wetter „sand“ in der Oberfläche | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1373 | Kampf bei Wetter „schnee“ in der Oberfläche | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1374 | Kampf bei Wetter „nebel“ in der Oberfläche | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1375 | Kampf bei Wetter „gewitter“ in der Oberfläche | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1376 | Kampfoberfläche: alle Kampfarten bis zum Ende spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1377 | Flucht | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1378 | Kampfprotokoll einsehbar | 🟦 Bereits umgesetzt | im Browser gesehen |
| 1379 | Effektivität wird vor der Wahl angezeigt | 🟦 Bereits umgesetzt | im Browser gesehen |
| 1380 | Fangchance wird vor dem Wurf angezeigt | 🟦 Bereits umgesetzt | im Browser gesehen |

## Speichern

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1381 | Speichern und Laden erhält den Stand | ✅ Erfolgreich getestet | Regeltest |
| 1382 | Mindestens vier Spielstände | ✅ Erfolgreich getestet | Datenprüfung |
| 1383 | Code zum Übertragen | ✅ Erfolgreich getestet | Regeltest |
| 1384 | Beschädigte Daten werden erkannt | ✅ Erfolgreich getestet | Regeltest |
| 1385 | Neuere Version wird abgelehnt | ✅ Erfolgreich getestet | Regeltest |
| 1386 | Fortsetzen nach Neuladen | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1387 | Automatischer Stand überlebt geschlossenen Tab | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |

## Benutzeroberfläche

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1388 | Menü „Team“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1389 | Menü „Lumidex“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1390 | Menü „Tasche“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1391 | Menü „Karte“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1392 | Menü „Missionen“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1393 | Menü „Trainerkarte“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1394 | Menü „Sammlungen“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1395 | Menü „Erfolge“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1396 | Menü „Einstellungen“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1397 | Menü „Speichern“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |
| 1398 | Menü „Hilfe“ hat Inhalt und reagiert | ✅ Erfolgreich getestet | Browserdurchlauf (1 Prüfungen) |

## Geräte und Bedienung

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1399 | Hochformat: Joystick sichtbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1400 | Hochformat: Joystick bewegt die Figur | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1401 | Hochformat: Attacken liegen im Bild | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1402 | Hochformat: Kampf per Tippen spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1403 | Hochformat: Lumidex passt in die Breite | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1404 | Hochformat: Tasche passt in die Breite | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1405 | Hochformat: Karte passt in die Breite | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1406 | Hochformat: Einstellungen passt in die Breite | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1407 | Querformat: Joystick sichtbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1408 | Querformat: Joystick bewegt die Figur | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1409 | Querformat: Attacken liegen im Bild | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1410 | Querformat: Kampf per Tippen spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1411 | Querformat: Lumidex passt in die Breite | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1412 | Querformat: Tasche passt in die Breite | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1413 | Querformat: Karte passt in die Breite | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1414 | Querformat: Einstellungen passt in die Breite | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1415 | Tablet: Joystick sichtbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1416 | Tablet: Joystick bewegt die Figur | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1417 | Tablet: Attacken liegen im Bild | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1418 | Tablet: Kampf per Tippen spielbar | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1419 | Tablet: Lumidex passt in die Breite | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1420 | Tablet: Tasche passt in die Breite | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1421 | Tablet: Karte passt in die Breite | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1422 | Tablet: Einstellungen passt in die Breite | 🟦 Bereits umgesetzt | noch ohne automatischen Nachweis |
| 1423 | Test auf echtem iPhone und iPad (Safari) | ⬜ Noch offen | nur in Chromium mit simuliertem Touch geprüft |
| 1424 | Test auf echten Android-Geräten | ⬜ Noch offen | nur in Chromium mit simuliertem Touch geprüft |
| 1425 | Test in Firefox | ⬜ Noch offen | Browser stand in der Entwicklungsumgebung nicht zur Verfügung |

## Tageszeit und Wetter

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1426 | Sechs Tageszeiten | ✅ Erfolgreich getestet | Datenprüfung |
| 1427 | Zeitabhängige Begegnungen | ✅ Erfolgreich getestet | Datenprüfung |
| 1428 | Wetterabhängige Begegnungen | ✅ Erfolgreich getestet | Datenprüfung |

## Forschung

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1429 | Alle Fossilien rekonstruierbar | ✅ Erfolgreich getestet | Regeltest |
| 1430 | Fünf Laborstufen | ✅ Erfolgreich getestet | Datenprüfung |

## Erkundung und Bewegung

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1431 | Zoom, Ebenen und Markierungen auf der Karte | 🟦 Bereits umgesetzt | eingebaut und im Browser gesehen, ohne vollständige automatische Prüfung |
| 1432 | Schnellreise | 🟦 Bereits umgesetzt | eingebaut und im Browser gesehen, ohne vollständige automatische Prüfung |
| 1433 | Rad, Rennen, Surfen, Tauchen, Klettern | 🟦 Bereits umgesetzt | eingebaut und im Browser gesehen, ohne vollständige automatische Prüfung |
| 1434 | Begleiter folgt sichtbar und reagiert | 🟦 Bereits umgesetzt | eingebaut und im Browser gesehen, ohne vollständige automatische Prüfung |

## Qualität

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1435 | Komplettdurchlauf von Hand durch einen Menschen | ⬜ Noch offen | bisher automatische Durchläufe mit starkem Team |

## Barrierefreiheit

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1436 | Vollständige Bedienung mit Bildschirmleser | 🟨 In Bearbeitung | Dialoge und Menüs sind beschriftet, die Spielwelt selbst nicht |
| 1437 | Große Schrift, hoher Kontrast, weniger Bewegung | 🟦 Bereits umgesetzt | in den Einstellungen |
| 1438 | Tasten frei belegbar | 🟦 Bereits umgesetzt | in den Einstellungen |

## Grafik

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1439 | Jede Kreatur wird aus Bauplan, Typ und Startwert als eigenes Pixelbild gezeichnet | 🟦 Bereits umgesetzt | im Programm erzeugt |
| 1440 | Von Hand gezeichnete Einzelbilder für alle 1.044 Kreaturen | ⬜ Noch offen | Arten desselben Bauplans sehen sich ähnlich |
| 1441 | Eigene mehrstufige Angriffs-Animationen pro Kreatur | ⬜ Noch offen | Attacken sind animiert, Kreaturen bewegen sich nur einfach |

## Leistung

| Nr. | Anforderung | Status | Nachweis |
|---|---|---|---|
| 1442 | Messung auf schwachen Mobilgeräten | ⬜ Noch offen | noch nicht möglich |
