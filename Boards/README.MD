# µC Board Atlas

Eine kleine, eigenständige Webseite als Nachschlagewerk für Mikrocontroller-Boards: Pinouts, Schaltpläne, Pin-Tabellen und weiterführende Links auf einen Blick. Es wird kein Server und keine Installation benötigt.

## Inhalt

- [Wichtig vorab: Wo werden Einträge gespeichert?](#wichtig-vorab-wo-werden-einträge-gespeichert)
- [Projektstruktur](#projektstruktur)
- [Starten](#starten)
- [Bedienung der Oberfläche](#bedienung-der-oberfläche)
- [Neuen Eintrag anlegen](#neuen-eintrag-anlegen)
  - [Weg A: Direkt in `boards.js` (dauerhaft)](#weg-a-direkt-in-boardsjs-dauerhaft)
  - [Weg B: Über „+ Eintrag“ (lokal im Browser)](#weg-b-über--eintrag-lokal-im-browser)
  - [Lokalen Eintrag dauerhaft übernehmen](#lokalen-eintrag-dauerhaft-übernehmen)
- [Felder eines Eintrags](#felder-eines-eintrags)
- [Bilder hinzufügen](#bilder-hinzufügen)
- [Fehlerbehebung](#fehlerbehebung)

---

## Wichtig vorab: Wo werden Einträge gespeichert?

Es gibt **zwei getrennte Datenquellen**, die in der Übersicht zusammengeführt werden:

| | `boards.js` | „+ Eintrag“ in der Oberfläche |
|---|---|---|
| **Speicherort** | Datei `boards.js` im Projektordner | `localStorage` des Browsers, Schlüssel `uc-boards-local` |
| **Dauerhaft?** | Ja, solange die Datei existiert | Nur im jeweiligen Browser/Profil |
| **Für andere sichtbar?** | Ja, wenn die Dateien weitergegeben werden | **Nein**, nur auf diesem Rechner in diesem Browser |
| **Kennzeichnung** | – | Badge **LOKAL** auf der Karte |
| **Tabellen möglich?** | Ja | Nein (nur über `boards.js`) |

**Was das bedeutet:**

- Ein Klick auf **„+ Eintrag“ → „Speichern“ ändert `boards.js` nicht.** Der Eintrag wird ausschließlich im `localStorage` des Browsers abgelegt.
- Lokale Einträge sind in einem **anderen Browser**, auf einem **anderen Rechner** oder im **Inkognito-Modus** nicht vorhanden.
- Lokale Einträge gehen **verloren**, wenn die Website-Daten bzw. der Cache des Browsers gelöscht werden. Bei Aufruf per `file://` kann der Speicher je nach Browser zudem pro Datei/Ordner getrennt sein.
- Möchtest du einen Eintrag **dauerhaft** behalten oder teilen, musst du ihn nach `boards.js` übernehmen (siehe [Lokalen Eintrag dauerhaft übernehmen](#lokalen-eintrag-dauerhaft-übernehmen)).

Die Rohdaten der lokalen Einträge lassen sich einsehen über:
`F12` → *Application* (Chrome/Edge) bzw. *Speicher* (Firefox) → *Local Storage* → `uc-boards-local`.

---

## Projektstruktur

```
.
├── index.html      Oberfläche (Übersicht, Suche, Filter, Detailseite)
├── boards.js       Datenbasis: alle dauerhaften Einträge
├── README.MD       diese Datei
└── pic/            Bilder (Pinouts, Schaltpläne, Vorschaubilder)
```

Alle Pfade in `boards.js` sind relativ zu `index.html` angegeben, z. B. `./pic/pinout_ArduinoNano.jpeg`.

## Starten

`index.html` einfach per Doppelklick im Browser öffnen. Die Dateien `index.html`, `boards.js` und der Ordner `pic/` müssen dabei im selben Verzeichnis liegen.

---

## Bedienung der Oberfläche

**Übersicht**

- **Suche:** Das Suchfeld durchsucht Name, Chip, Tags und Hinweistext.
- **Filter:** Die Schlagworte (Tags) aller Einträge erscheinen automatisch als Filter-Chips. Ein Klick auf einen Chip filtert die Liste, „Alle“ hebt den Filter auf.
- **Zähler:** Oberhalb der Karten steht, wie viele Boards gerade angezeigt werden.
- **Karte anklicken:** öffnet die Detailseite des Boards.

**Detailseite**

- **Hinweise:** Optionaler Hinweistext zum Board.
- **Pinout & Schaltpläne:** Galerie der Bilder. Ein Klick vergrößert das Bild (Lightbox), ein weiterer Klick oder `Esc` schließt sie.
- **Tabellen:** Tabellen mit mehr als 8 Zeilen haben ein eigenes Filterfeld („Tabelle filtern …“).
- **Links:** Weiterführende Links öffnen in einem neuen Tab.
- **Zurück:** Über „← Übersicht“, den Brotkrumenpfad oder das Logo oben links.
- Jede Detailseite hat eine eigene Adresse (z. B. `index.html#/esp32-c3-supermini`) und lässt sich als Lesezeichen speichern.

**Nur bei lokalen Einträgen (Badge LOKAL)**

- **Als Code exportieren:** kopiert den Eintrag als fertigen Codeblock in die Zwischenablage (siehe unten).
- **Löschen:** entfernt den Eintrag aus dem `localStorage` (nach Rückfrage).

Einträge aus `boards.js` können in der Oberfläche **nicht** gelöscht oder bearbeitet werden, sondern nur direkt in der Datei.

---

## Neuen Eintrag anlegen

### Weg A: Direkt in `boards.js` (dauerhaft)

Empfohlen, wenn der Eintrag bleiben soll oder eine Tabelle enthalten soll.

1. `boards.js` in einem Texteditor öffnen.
2. Einen bestehenden Block kopieren und **ans Ende der Liste** setzen, vor der abschließenden Klammer `];`.
3. Das **Komma** nach dem vorherigen Eintrag nicht vergessen.
4. Werte anpassen und speichern.
5. `index.html` im Browser neu laden (`F5`). Übersicht, Suche, Filter und Detailseite entstehen automatisch.

Minimalbeispiel:

```js
{
  id: "rpi-pico",
  name: "Raspberry Pi Pico",
  chip: "RP2040",
  tags: ["ARM", "RP2040", "Pico"],
  images: [
    { src: "./pic/pinout_pico.png", title: "Pinout" },
    { src: "./pic/schematic_pico.png", title: "Schaltplan" }
  ],
  links: [
    { label: "Datenblätter", url: "https://datasheets.raspberrypi.com/" }
  ]
}
```

Beispiel mit Tabelle (nur über `boards.js` möglich):

```js
tables: [{
  title: "Strapping Pins",
  intro: "Boot-Strapping-Pins und deren Standardpegel sowie Funktion.",
  columns: ["GPIO Pin", "Default", "Controls"],
  rows: [
    ["GPIO2", "Floating", "Boot mode"],
    ["GPIO9", "Pull-up", "Boot mode"]
  ]
}]
```

### Weg B: Über „+ Eintrag“ (lokal im Browser)

Praktisch zum schnellen Ausprobieren. **Der Eintrag liegt danach nur im Browser** (siehe [Wichtig vorab](#wichtig-vorab-wo-werden-einträge-gespeichert)).

1. Oben rechts auf **„+ Eintrag“** klicken.
2. Formular ausfüllen:
   - **Name** (Pflichtfeld)
   - **Chip / Controller**
   - **Tags**, durch Komma getrennt: `ARM, RP2040, Pico`
   - **Bilder**, eine Zeile pro Bild im Format `Pfad | Titel`:
     `./pic/pinout_pico.png | Pinout`
   - **Links**, eine Zeile pro Link im Format `URL | Beschriftung`:
     `https://datasheets.raspberrypi.com/ | Datenblätter`
   - **Hinweise** als Freitext
3. **„Speichern“** klicken. Die Detailseite öffnet sich, die Karte trägt das Badge **LOKAL**.

Die `id` wird automatisch aus dem Namen erzeugt (Kleinbuchstaben, Sonderzeichen werden zu `-`) und bei Dopplungen durchnummeriert (`…-2`, `…-3`).

### Lokalen Eintrag dauerhaft übernehmen

1. Den lokalen Eintrag in der Übersicht öffnen.
2. Auf **„Als Code exportieren“** klicken. Der Codeblock liegt jetzt in der Zwischenablage. Falls das der Browser nicht erlaubt, erscheint stattdessen ein Fenster zum manuellen Kopieren.
3. In `boards.js` am Ende der Liste einfügen (der Block endet bereits mit einem Komma; beim letzten Eintrag vor `];` kann das Komma stehen bleiben oder entfallen).
4. Speichern und die Seite neu laden.
5. Den lokalen Eintrag anschließend über **„Löschen“** entfernen, sonst erscheint das Board doppelt.

---

## Felder eines Eintrags

| Feld | Pflicht | Beschreibung |
|---|---|---|
| `id` | ja | Eindeutig, ohne Leerzeichen. Wird für die Adresse der Detailseite verwendet. |
| `name` | ja | Anzeigename. |
| `chip` | nein | Controller bzw. Chip in Kurzform. |
| `tags` | nein | Liste von Schlagworten. Werden automatisch zu Filtern. |
| `preview` | nein | Vorschaubild für die Karte. Ohne Angabe wird das erste Bild aus `images` verwendet. |
| `notes` | nein | Hinweistext, wird auf der Detailseite angezeigt. |
| `images` | nein | Liste aus `{ src, title }`: Pinout, Schaltplan usw. |
| `links` | nein | Liste aus `{ label, url }`: weiterführende Links. |
| `tables` | nein | Liste aus `{ title, intro, columns: [...], rows: [[...], ...] }`. `intro` ist optional. |

---

## Bilder hinzufügen

1. Bilddatei in den Ordner `pic/` legen (z. B. `png`, `jpg`, `webp`).
2. Im Eintrag mit relativem Pfad referenzieren: `./pic/dateiname.png`.
3. Dateinamen und Groß-/Kleinschreibung genau übernehmen. Auf manchen Systemen ist der Pfad case-sensitive.

---

## Fehlerbehebung

| Problem | Ursache / Lösung |
|---|---|
| Seite zeigt keine Boards | `boards.js` liegt nicht neben `index.html` oder enthält einen Syntaxfehler (fehlendes Komma, nicht geschlossene Klammer). Browser-Konsole mit `F12` prüfen. |
| „Bild nicht gefunden: …“ | Pfad oder Dateiname stimmt nicht, oder die Datei fehlt in `pic/`. |
| Lokaler Eintrag ist verschwunden | Anderer Browser/Profil, Inkognito-Modus oder Website-Daten wurden gelöscht. Künftig per „Als Code exportieren“ in `boards.js` sichern. |
| „Speichern im Browser nicht möglich“ | `localStorage` ist blockiert (z. B. strikte Datenschutzeinstellungen oder Inkognito). Eintrag stattdessen direkt in `boards.js` anlegen. |
| Board erscheint doppelt | Lokaler Eintrag wurde nach `boards.js` übernommen, aber nicht gelöscht. Den Eintrag mit Badge **LOKAL** löschen. |
| Änderung in `boards.js` nicht sichtbar | Seite neu laden, notfalls mit `Strg + F5`. |
