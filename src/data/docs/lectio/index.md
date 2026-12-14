---
title: "Introduzione a Lectio"
description: "Cos'è Lectio, il sistema per il Kindle 4 senza touch: cosa fa, cosa non fa, su quali Kindle è provato, quando usa il Wi-Fi e dove tiene i dati."
project: "lectio"
order: 1
section: "Iniziare"
---

## Cos'è Lectio

**Lectio** è un piccolo sistema operativo per il **Kindle 4** (2011), il Kindle senza touch con il tasto a 5 direzioni e senza tastiera. Sostituisce il software di sistema di Amazon: all'accensione parte Lectio, che mostra il libro che stai leggendo e il resto della libreria. Il **Kindle di 5ª generazione** (2012) ha gli stessi tasti, ma con Lectio non è provato: vedi [Dispositivi](#dispositivi).

È nato come fork di [minios](https://github.com/ywtak/minos) di **ywtak** e ne conserva le basi: l'avvio sul kernel di Amazon, la gestione dello schermo e-ink, dei tasti e della USB, gli script di installazione e ripristino, il cuore del lettore e i giochi. Lectio ha aggiunto una nuova interfaccia (ispirata al tema RoundedRaff di CrossPoint Reader), un lettore più completo, l'italiano e l'inglese, e un simulatore per computer. I documenti si aprono con [MuPDF](https://mupdf.com).

Il codice è su [GitHub](https://github.com/dimpemekug/Lectio), sotto licenza **GPL-2.0** come minios.

## Cosa fa

- **Home**: la copertina del libro in lettura, con l'autore e la percentuale letta; sotto, Continua a leggere, Libreria, Cartelle, Trasferimento Wi-Fi, Giochi e Impostazioni.
- **Tre temi** per tutto ciò che sta attorno ai libri: **Codex** (il predefinito), **Classico** e **Tattico**. Vedi [Impostazioni, USB e giochi](/progetti/lectio/docs/impostazioni-usb-e-giochi/#temi).
- **Libreria**: schede Recenti, Titolo e Autore, in elenco o a copertine. Vedi [Libreria e cartelle](/progetti/lectio/docs/libreria-e-cartelle/).
- **Lettura** di EPUB, MOBI, FB2, TXT e PDF, con indice, segnalibri, note e link, evidenziazioni, barra di stato e modalità notte. Vedi [Lettura](/progetti/lectio/docs/lettura/).
- **Impostazioni** in quattro schede, orologio regolato dalla rete, schermata di riposo, unità USB e giochi (Sudoku, Dama, Scacchi). Vedi [Impostazioni, USB e giochi](/progetti/lectio/docs/impostazioni-usb-e-giochi/).
- **Trasferimento Wi-Fi**: invia, scarica ed elimina i libri da un browser della tua rete, dopo aver scritto il PIN mostrato dal Kindle. Vedi [Trasferimento Wi-Fi](/progetti/lectio/docs/trasferimento-wi-fi/).
- Interfaccia in **italiano** e in **inglese**.

## Cosa non fa

- Niente **store** Amazon, **Whispersync** né sincronizzazione con Amazon. Il **Wi-Fi** si accende solo mentre è aperta la schermata Trasferimento Wi-Fi, per la pagina web dei libri sulla tua rete, e per pochi secondi all'avvio, al massimo una volta a settimana, per chiedere l'ora a un server NTP (si spegne in Impostazioni › Sistema › **Ora dalla rete**). Lectio non si collega a nessun altro servizio su Internet.
- Niente libri in formato Kindle (**AZW**, **KFX**) né libri con **DRM**. Funzionano EPUB, MOBI, FB2, TXT e PDF senza DRM.
- Niente touch: si usa solo con i tasti fisici.
- Niente immagini pronte da scaricare: ognuno compila la propria partendo dal backup del suo Kindle. Vedi [Installazione e ritorno al software Amazon](/progetti/lectio/docs/installazione/).

## Dispositivi

| Dispositivo | Stato |
|---|---|
| **Kindle 4** (2011, argento, numero di serie `B00E…`) | Provato: usato ogni giorno su un esemplare con firmware 4.1.3, l'unico su cui Lectio è stato avviato |
| **Kindle di 5ª generazione** (2012, nero, numero di serie `9023…`) | Non provato: il modello per cui è nato minios, con la stessa disposizione del disco e gli stessi tasti, ma Lectio non ci è mai stato installato |
| **Kindle Touch, Paperwhite e successivi** | Non supportati |
| **Kindle Keyboard e precedenti** | Non supportati |

Prima dell'installazione il Kindle deve avere il firmware Amazon **4.1.x**. Se hai un Kindle di 5ª generazione saresti il primo a provarlo: il controllo della disposizione del disco, prima del backup, ti ferma se il tuo è diverso.

## Dove stanno i tuoi dati

Lectio monta il sistema in sola lettura e tiene tutto sul disco USB del Kindle, quello che vedi dal computer:

| Cartella o file | Contenuto |
|---|---|
| `.lectio/` | posizioni di lettura, segnalibri, evidenziazioni, libri finiti, impostazioni, lingua, velocità di lettura, conteggio delle pagine, indice della libreria, copertine, partite salvate e il log `log.txt` |
| `.lectio/wifi.txt` | il nome della rete Wi-Fi e la sua password, in chiaro; accanto, i log del Wi-Fi (`wifi-log.txt`, senza la password, e `wifi-time-log.txt` per l'ora dalla rete) |
| `.lectio/clock`, `.lectio/timezone` | l'ultima ora nota e il fuso orario |
| `books/` | la cartella dove arrivano i libri inviati via Wi-Fi |
| `documents/I miei ritagli.txt` | evidenziazioni e segnalibri con Lectio in italiano, nel formato del Kindle italiano; in inglese `documents/My Clippings.txt` |
| `screenshots/` | gli screenshot fatti dal menu del libro |
| `lectio-flash/` | i file dell'installazione, le immagini di ripristino e il log `flash.log` |

La cartella `.lectio` è nascosta nel Kindle ma visibile dal computer: puoi copiarla per un backup.

## Rischi

L'installazione sostituisce il software del Kindle e **può renderlo inutilizzabile**. Il backup completo è l'unico modo per tornare al software Amazon. Il sonno profondo è spento in partenza, quindi la batteria dura giorni e non settimane. La pagina del Trasferimento Wi-Fi è in HTTP semplice: usala solo sulla tua rete. Il jailbreak e il nuovo sistema sono fuori garanzia. I dettagli sono nella [pagina del progetto](/progetti/lectio/) e in [Installazione e ritorno al software Amazon](/progetti/lectio/docs/installazione/).
