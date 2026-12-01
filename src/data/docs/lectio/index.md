---
title: "Introduzione a Lectio"
description: "Cos'è Lectio, il sistema per Kindle 4 e Kindle di 5ª generazione: cosa fa, cosa non fa, su quali Kindle funziona e dove tiene i tuoi dati."
project: "lectio"
order: 1
section: "Iniziare"
---

## Cos'è Lectio

**Lectio** è un piccolo sistema operativo per il **Kindle 4** (2011) e il **Kindle di 5ª generazione** (2012), i due Kindle senza touch con il tasto a 5 direzioni e senza tastiera. Sostituisce il software di sistema di Amazon: all'accensione parte Lectio, che mostra il libro che stai leggendo e il resto della libreria.

È nato come fork di [minios](https://github.com/ywtak/minos) di **ywtak** e ne conserva le basi: l'avvio sul kernel di Amazon, la gestione dello schermo e-ink, dei tasti e della USB, gli script di installazione e ripristino, il cuore del lettore e i giochi. Lectio ha aggiunto una nuova interfaccia (ispirata al tema RoundedRaff di CrossPoint Reader), un lettore più completo, l'italiano e l'inglese, e un simulatore per computer. I documenti si aprono con [MuPDF](https://mupdf.com).

Il codice è su [GitHub](https://github.com/dimpemekug/Lectio), sotto licenza **GPL-2.0** come minios.

## Cosa fa

- **Home**: la copertina del libro in lettura, con l'autore e la percentuale letta; sotto, Continua a leggere, Libreria, Cartelle, Giochi e Impostazioni.
- **Libreria**: schede Recenti, Titolo e Autore, in elenco o a copertine. Vedi [Libreria e cartelle](/progetti/lectio/docs/libreria-e-cartelle/).
- **Lettura** di EPUB, MOBI, FB2, TXT e PDF, con indice, segnalibri, note e link, evidenziazioni, barra di stato e modalità notte. Vedi [Lettura](/progetti/lectio/docs/lettura/).
- **Impostazioni**, schermata di riposo, unità USB e giochi (Sudoku, Dama, Scacchi). Vedi [Impostazioni, USB e giochi](/progetti/lectio/docs/impostazioni-usb-e-giochi/).
- Interfaccia in **italiano** e in **inglese**.

## Cosa non fa

- Niente **store** Amazon, **Whispersync** né **Wi-Fi**: Lectio non usa la rete.
- Niente libri in formato Kindle (**AZW**, **KFX**) né libri con **DRM**. Funzionano EPUB, MOBI, FB2, TXT e PDF senza DRM.
- Niente touch: si usa solo con i tasti fisici.
- Niente immagini pronte da scaricare: ognuno compila la propria partendo dal backup del suo Kindle. Vedi [Installazione e ritorno al software Amazon](/progetti/lectio/docs/installazione/).

## Dispositivi

| Dispositivo | Stato |
|---|---|
| **Kindle 4** (2011, argento, numero di serie `B00E…`) | Supportato: usato ogni giorno su un esemplare con firmware 4.1.3 |
| **Kindle di 5ª generazione** (2012, nero, numero di serie `9023…`) | Supportato: il modello per cui è nato minios, con la stessa disposizione del disco e gli stessi tasti |
| **Kindle Touch, Paperwhite e successivi** | Non supportati |
| **Kindle Keyboard e precedenti** | Non supportati |

Prima dell'installazione il Kindle deve avere il firmware Amazon **4.1.x**.

## Dove stanno i tuoi dati

Lectio monta il sistema in sola lettura e tiene tutto sul disco USB del Kindle, quello che vedi dal computer:

| Cartella o file | Contenuto |
|---|---|
| `.lectio/` | posizioni di lettura, segnalibri, evidenziazioni, libri finiti, impostazioni, lingua, velocità di lettura, conteggio delle pagine, indice della libreria, copertine, partite salvate e il log `log.txt` |
| `documents/My Clippings.txt` | i passi evidenziati, nel formato del Kindle |
| `screenshots/` | gli screenshot fatti dal menu del libro |
| `lectio-flash/` | i file dell'installazione, le immagini di ripristino e il log `flash.log` |

La cartella `.lectio` è nascosta nel Kindle ma visibile dal computer: puoi copiarla per un backup.

## Rischi

L'installazione sostituisce il software del Kindle e **può renderlo inutilizzabile**. Il backup completo è l'unico modo per tornare al software Amazon. Il sonno profondo è spento in partenza, quindi la batteria dura giorni e non settimane. Il jailbreak e il nuovo sistema sono fuori garanzia. I dettagli sono nella [pagina del progetto](/progetti/lectio/) e in [Installazione e ritorno al software Amazon](/progetti/lectio/docs/installazione/).
