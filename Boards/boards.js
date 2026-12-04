/*
 * ============================================================
 *  boards.js  –  Datenbasis der Platinenübersicht
 * ============================================================
 *  NEUEN EINTRAG HINZUFÜGEN: Block unten kopieren, ans Ende der
 *  Liste setzen (Komma nicht vergessen) und anpassen. Fertig –
 *  die Übersicht, Suche, Filter und Detailseite entstehen automatisch.
 *
 *  Felder:
 *    id       eindeutig, ohne Leerzeichen (wird für die URL genutzt)
 *    name     Anzeigename
 *    chip     Controller / Chip (kurz)
 *    tags     Liste von Schlagworten (werden automatisch zu Filtern)
 *    preview  (optional) Vorschaubild, sonst das erste Bild
 *    notes    (optional) Hinweistext
 *    images   [{ src, title }]  Pinout, Schaltplan ...
 *    links    [{ label, url }]  weiterführende Links
 *    tables   (optional) [{ title, intro, columns: [...], rows: [[...], ...] }]
 *
 *  Tipp: Einträge lassen sich auch direkt in der Oberfläche über
 *  „+ Eintrag" anlegen (lokal im Browser) und von dort als Code
 *  exportieren, um sie hier einzufügen.
 */
window.BOARDS = [

  {
    id: "arduino-nano",
    name: "Arduino Nano",
    chip: "ATmega328P",
    tags: ["AVR", "Arduino"],
    images: [
      { src: "./pic/pinout_ArduinoNano.jpeg", title: "Pinout" },
      { src: "./pic/schematic_ArduinoNanoClone.png", title: "Schaltplan" }
    ],
    links: []
  },

  {
    id: "samd21-mini",
    name: "SAMD21 Mini",
    chip: "SAMD21 (kompatibel Feather M0)",
    tags: ["ARM", "SAMD21", "Feather-kompatibel"],
    images: [
      { src: "./pic/pinout_SAMD21-MINI.png", title: "Pinout" },
      { src: "./pic/schematic_SAMD21-MINI.png", title: "Schaltplan" }
    ],
    links: [],
    tables: [{
      title: "Pinout Details",
      columns: ["Pin Nr.", "Board Pin", "Label/Name", "Comments"],
      rows: [
        ["0","RX","PA11","EIC/EXTINT[11], ADC/AIN[19], PTC/X[3], *SERCOM0/PAD[3], SERCOM2/PAD[3], TCC0/WO[3], TCC1/WO[1]"],
        ["1","TX","PA10","EIC/EXTINT[10], ADC/AIN[18], PTC/X[2], *SERCOM0/PAD[2], TCC0/WO[2], TCC1/WO[0]"],
        ["2","2","PA14","EIC/EXTINT[14], SERCOM2/PAD[2], SERCOM4/PAD[2], TC3/WO[0], TCC0/WO[4]"],
        ["3","~3","PA09","EIC/EXTINT[9], ADC/AIN[17], PTC/X[1], SERCOM0/PAD[1], SERCOM2/PAD[1], *TCC0/WO[1], TCC1/WO[3]"],
        ["4","~4","PA08","EIC/NMI, ADC/AIN[16], PTC/X[0], SERCOM0/PAD[0], SERCOM2/PAD[0], *TCC0/WO[0], TCC1/WO[2]"],
        ["5","~5","PA15","EIC/EXTINT[15], SERCOM2/PAD[3], SERCOM4/PAD[3], *TC3/WO[1], TCC0/WO[5]"],
        ["6","~6","PA20","EIC/EXTINT[4], PTC/X[8], SERCOM5/PAD[2], SERCOM3/PAD[2], *TCC0/WO[6]"],
        ["7","7","PA21","EIC/EXTINT[5], PTC/X[9], SERCOM5/PAD[3], SERCOM3/PAD[3], TCC0/WO[7]"],
        ["8","~8","PA06","EIC/EXTINT[6], ADC/AIN[6], AC/AIN[2], PTC/Y[4], SERCOM0/PAD[2], *TCC1/WO[0]"],
        ["9","~9","PA07","EIC/EXTINT[7], ADC/AIN[7], AC/AIN[3], PTC/Y[5], SERCOM0/PAD[3], *TCC1/WO[1]"],
        ["10","~10","PA18","EIC/EXTINT[2], PTC/X[6], +SERCOM1/PAD[2], SERCOM3/PAD[2], *TC3/WO[0], TCC0/WO[2]"],
        ["11","~11","PA16","EIC/EXTINT[0], PTC/X[4], +SERCOM1/PAD[0], SERCOM3/PAD[0], *TCC2/WO[0], TCC0/WO[6]"],
        ["12","~12","PA19","EIC/EXTINT[3], PTC/X[7], +SERCOM1/PAD[3], SERCOM3/PAD[3], TC3/WO[1], *TCC0/WO[3]"],
        ["13","~13","PA17","LED, EIC/EXTINT[1], PTC/X[5], +SERCOM1/PAD[1], SERCOM3/PAD[1], *TCC2/WO[1], TCC0/WO[7]"],
        ["14","A0","PA02","A0, EIC/EXTINT[2], *ADC/AIN[0], DAC/VOUT, PTC/Y[0]"],
        ["15","A1","PB08","A1, EIC/EXTINT[8], *ADC/AIN[2], PTC/Y[14], SERCOM4/PAD[0], TC4/WO[0]"],
        ["16","A2","PB09","A2, EIC/EXTINT[9], *ADC/AIN[3], PTC/Y[15], SERCOM4/PAD[1], TC4/WO[1]"],
        ["17","A3","PA04","A3, EIC/EXTINT[4], *ADC/AIN[4], AC/AIN[0], PTC/Y[2], SERCOM0/PAD[0], TCC0/WO[0]"],
        ["18","A4","PA05","A4, EIC/EXTINT[5], *ADC/AIN[5], AC/AIN[1], PTC/Y[5], SERCOM0/PAD[1], TCC0/WO[1]"],
        ["19","A5","PB02","A5, EIC/EXTINT[2], *ADC/AIN[10], PTC/Y[8], SERCOM5/PAD[0]"],
        ["20","SDA","PA22","SDA, EIC/EXTINT[6], PTC/X[10], *SERCOM3/PAD[0], SERCOM5/PAD[0], TC4/WO[0], TCC0/WO[4]"],
        ["21","SCL","PA23","SCL, EIC/EXTINT[7], PTC/X[11], *SERCOM3/PAD[1], SERCOM5/PAD[1], TC4/WO[1], TCC0/WO[5]"],
        ["22","MISO","PA12","EIC/EXTINT[12], SERCOM2/PAD[0], *SERCOM4/PAD[0], TCC2/WO[0], TCC0/WO[6]"],
        ["23","MOSI","PB10","EIC/EXTINT[10], *SERCOM4/PAD[2], TC5/WO[0], TCC0/WO[4]"],
        ["24","SCK","PB11","EIC/EXTINT[11], *SERCOM4/PAD[3], TC5/WO[1], TCC0/WO[5]"],
        ["27","","PA28","USB_HOST_ENABLE, EIC/EXTINT[8]"],
        ["28","","PA24","USB_NEGATIVE, *USB/DM"],
        ["29","","PA25","USB_POSITIVE, *USB/DP"],
        ["30","","PB22","EDBG_UART TX, *SERCOM5/PAD[2]"],
        ["31","","PB23","EDBG_UART RX, *SERCOM5/PAD[3]"],
        ["32","","PA22","EDBG_SDA (Pin 20)"],
        ["33","","PA23","EDBG_SCL (Pin 21)"],
        ["34","","PA19","EDBG_MISO, EIC/EXTINT[3], *SERCOM1/PAD[3], SERCOM3/PAD[3], TC3/WO[1], TCC0/WO[3]"],
        ["35","","PA16","EDBG_MOSI, EIC/EXTINT[0], *SERCOM1/PAD[0], SERCOM3/PAD[0], TCC2/WO[0], TCC0/WO[6]"],
        ["36","","PA18","EDBG_SS, EIC/EXTINT[2], *SERCOM1/PAD[2], SERCOM3/PAD[2], TC3/WO[0], TCC0/WO[2]"],
        ["37","","PA17","EDBG_SCK, EIC/EXTINT[1], *SERCOM1/PAD[1], SERCOM3/PAD[1], TCC2/WO[1], TCC0/WO[7]"],
        ["38","ATN","PA13","EDBG_GPIO0, EIC/EXTINT[13], SERCOM2/PAD[1], SERCOM4/PAD[1], *TCC2/WO[1], TCC0/WO[7]"],
        ["39","","PA21","EDBG_GPIO1 (Pin 7)"],
        ["40","","PA06","EDBG_GPIO2 (Pin 8)"],
        ["41","","PA07","EDBG_GPIO3 (Pin 9)"],
        ["42","AREF","PA03","EIC/EXTINT[3], *[ADC|DAC]/VREFA, ADC/AIN[1], PTC/Y[1]"],
        ["43","","PA02","Alternate use of A0 (DAC output)"],
        ["44","","PA30","SWCLK, alternate use EXTINT[10], TCC1/WO[0], SERCOM1/PAD[2]"],
        ["45","","PA31","SWDIO, alternate use EXTINT[11], TCC1/WO[1], SERCOM1/PAD[3]"],
        ["","","PA00","XIN32, EIC/EXTINT[0], SERCOM1/PAD[0], TCC2/WO[0]"],
        ["","","PA01","XOUT32, EIC/EXTINT[1], SERCOM1/PAD[1], TCC2/WO[1]"]
      ]
    }]
  },

  {
    id: "arduino-supermini",
    name: "Arduino SuperMini",
    chip: "Nano-Klon (AVR)",
    tags: ["AVR", "Arduino"],
    images: [
      { src: "./pic/pinout_NanoSuperMini.webp", title: "Pinout" },
      { src: "./pic/schematic_ArduinoNanoClone.png", title: "Schaltplan" }
    ],
    links: []
  },

  {
    id: "esp32-c3-supermini",
    name: "ESP32-C3 SuperMini",
    chip: "ESP32-C3",
    tags: ["ESP32", "RISC-V", "WiFi/BLE"],
    preview: "./pic/pinout_ESP32-C3-Super-Mini.webp",
    images: [
      { src: "./pic/pinout_esp32_c3_supermini.jpg", title: "Pinout (Unterseite)" },
      { src: "./pic/pinout_esp32_c3_supermini_under.jpg", title: "Pinout (Oberseite)" },
      { src: "./pic/schematic_esp32-c3-supermini.png", title: "Schaltplan" }
    ],
    links: [
      { label: "weitere Info (sudo.is)", url: "https://www.sudo.is/docs/esphome/boards/esp32c3supermini/" }
    ],
    tables: [{
      title: "Strapping Pins",
      intro: "Boot-Strapping-Pins und deren Standardpegel sowie Funktion.",
      columns: ["GPIO Pin", "Default", "Controls"],
      rows: [
        ["GPIO2", "Floating", "Boot mode"],
        ["GPIO8", "Floating", "Boot mode, ROM message printing"],
        ["GPIO9", "Pull-up", "Boot mode"]
      ]
    }]
  },

  {
    id: "esp32-s2",
    name: "ESP32-S2 (Lolin Mini)",
    chip: "ESP32-S2",
    tags: ["ESP32", "WiFi"],
    images: [
      { src: "./pic/pinout_ESP32_S2_mini.jpg", title: "Pinout" },
      { src: "./pic/schematic_ESP32-S2.png", title: "Schaltplan" }
    ],
    links: [
      { label: "weitere Info (sudo.is)", url: "https://www.sudo.is/docs/esphome/boards/esp32s2mini/" }
    ]
  },

  {
    id: "huzzah32",
    name: "Huzzah32 Feather",
    chip: "ESP32 (Adafruit HUZZAH-32)",
    tags: ["ESP32", "Adafruit", "Feather", "WiFi/BLE"],
    notes: "Für die Arduino-IDE das Board „Adafruit ESP32 Feather“ auswählen.",
    images: [
      { src: "./pic/pinout_HUZZAH32.png", title: "Pinout" },
      { src: "./pic/schematic_HUZZAH32.png", title: "Schaltplan" }
    ],
    links: [
      { label: "Arduino-IDE Setup", url: "https://learn.adafruit.com/adafruit-huzzah32-esp32-feather/using-with-arduino-ide" },
      { label: "weitere Info (Adafruit)", url: "https://learn.adafruit.com/adafruit-huzzah32-esp32-feather" }
    ]
  },

  {
    id: "m5stickc-plus2",
    name: "M5 StickC Plus2",
    chip: "ESP32",
    tags: ["ESP32", "M5Stack", "Display", "WiFi/BLE"],
    images: [
      { src: "./pic/pinout_M5StickC_Plus2.webp", title: "Pinout" },
      { src: "./pic/Schematic_M5StickC_Plus2_v0.5_page_01.png", title: "Schaltplan 1" },
      { src: "./pic/Schematic_M5StickC_Plus2_v0.5_page_02.png", title: "Schaltplan 2" },
      { src: "./pic/Schematic_M5StickC_Plus2_v0.5_page_03.png", title: "Schaltplan 3" }
    ],
    links: [
      { label: "weitere Info (M5Stack Docs)", url: "https://docs.m5stack.com/en/core/M5StickC%20PLUS2" }
    ]
  },

  {
    id: "feather-m0-basic",
    name: "Feather M0 Basic",
    chip: "ATSAMD21G18",
    tags: ["ARM", "SAMD21", "Adafruit", "Feather"],
    images: [
      { src: "./pic/Pinout_Feather_M0_Basic_Proto.png", title: "Pinout" },
      { src: "./pic/schematic_adafruit_products_M0.png", title: "Schaltplan" }
    ],
    links: [
      { label: "weitere Info (Adafruit)", url: "https://learn.adafruit.com/adafruit-feather-m0-basic-proto/overview" }
    ]
  },





{
  "id": "esp-12e-2",
  "name": "ESP-12E",
  "chip": "EPS8266",
  "tags": [
    "ESP"
  ],
  "notes": "ESP8266 als Modul ohne Transceiver",
  "images": [
    {
      "src": "./pic/ESP12E-Pinbelegung.png",
      "title": "Pinout"
    },
    {
      "src": "./pic/ESP12E-Beschaltung-Empfehlung.png",
      "title": "Schaltplan"
    }
  ],
  "links": [
    {
      "url": "https://elektro.turanis.de/html/prj460/index.html",
      "label": "https://elektro.turanis.de/html/prj460/index.html"
    }
  ]
},

];