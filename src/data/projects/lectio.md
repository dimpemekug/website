---
title: "Lectio"
seoTitle: "Lectio: sistema open source per Kindle 4 e Kindle 5"
applicationCategory: "OperatingSystem"
seoDescription: "Sistema per Kindle 4 e Kindle di 5ª generazione: libreria, lettore EPUB e PDF, segnalibri ed evidenziazioni. Gratuito, open source e senza pubblicità."
description: "Piccolo sistema operativo per il Kindle 4 e il Kindle di 5ª generazione senza touch: sostituisce il software Amazon e si apre sui tuoi libri EPUB, MOBI, FB2, TXT e PDF, senza store né rete. Gratuito e open source, senza pubblicità né acquisti."
pubDatetime: 2026-12-01T00:00:00+01:00
draft: false
tags: ["Kindle", "e-reader", "open source", "Linux"]
source: "https://github.com/dimpemekug/Lectio"
---

## Cos'è Lectio

Lectio è un piccolo sistema operativo per due vecchi Kindle con i tasti: il **Kindle 4** del 2011 e il **Kindle di 5ª generazione** del 2012. Prende il posto del software di sistema di Amazon e all'accensione mostra il libro che stai leggendo, con la libreria, le cartelle, i giochi e le impostazioni. Niente store, niente sincronizzazione, niente pubblicità.

È nato come fork di [minios](https://github.com/ywtak/minos) di **ywtak**, da cui riprende le basi: l'avvio sul kernel di Amazon, la gestione dello schermo e-ink, dei tasti e della USB, l'installazione e il ripristino, il cuore del lettore e i giochi. Lectio ci ha aggiunto una nuova interfaccia, un lettore più completo, l'italiano e l'inglese e un simulatore per computer. I documenti si aprono con [MuPDF](https://mupdf.com). Il codice è sotto licenza GPL-2.0, come minios.

Non ci sono immagini pronte da scaricare: l'immagine di sistema contiene i moduli del kernel e le immagini di riposo di Amazon, che la build copia dal backup del **tuo** Kindle. Ognuno quindi compila la propria, seguendo `INSTALL.md` nel repository, e non deve condividerla.

I dati di Lectio (posizioni di lettura, segnalibri, impostazioni, copertine, un log) restano sul Kindle, nella cartella `.lectio` del disco USB: la vedi dal computer e puoi copiarla per un backup. Lectio non usa la rete e il Wi-Fi resta spento.

## Funzionalità principali

- **Home sul libro in lettura**: la copertina grande con l'autore e la percentuale letta, poi Continua a leggere, Libreria, Cartelle, Giochi e Impostazioni
- **Libreria a schede**: Recenti, Titolo e Autore, in elenco o a copertine, con l'ordine invertibile, i gruppi per lettera o per autore e una barra di avanzamento su ogni libro iniziato
- **Opzioni di un libro**: informazioni, segna come finito, togli dai recenti, elimina
- **Formati**: EPUB, MOBI, FB2 e TXT impaginati sullo schermo; PDF ritagliato sul contenuto e adattato alla larghezza. Le copertine EPUB vengono dai metadati del libro
- **Testo su misura**: carattere da 16 a 32 px, tipo di carattere, allineamento, margini, interlinea e lo stile del libro attivo o spento; la posizione resta la stessa a ogni cambio
- **Navigazione**: indice, vai a una percentuale, segnalibri, capitolo successivo e precedente con il tasto a 5 direzioni
- **Note e link**: segui una nota o una voce dell'indice dentro il libro e torna alla pagina con Indietro
- **Evidenziazioni**: scegli un passo parola per parola; resta in grigio sulla pagina e finisce in `documents/My Clippings.txt`, nello stesso formato del Kindle
- **Barra di stato**: capitolo, pagina sul totale, percentuale e tempo rimanente calcolato sulla tua velocità di lettura
- **Modalità notte**: testo bianco su nero, con tratti più marcati per restare leggibile sull'e-ink
- **Cartelle**: tutti i file del disco con formato e dimensione; elimini file e cartelle, ma non `lectio-flash` (dove stanno il backup e le immagini di ripristino) né `.lectio`
- **Schermata di riposo**: la copertina del libro che stai leggendo, le immagini del Kindle, una tua immagine o il logo di Lectio
- **Unità USB**: collegato a un computer, il Kindle diventa un disco su cui copiare i libri
- **Giochi**: Sudoku, Dama e Scacchi, con la forza del Kindle scelta in Elo
- **In italiano e in inglese**
- **Gratuito e open source**: licenza GPL-2.0, senza pubblicità né acquisti

## Dispositivi supportati

| Dispositivo | Stato |
|---|---|
| **Kindle 4** (2011, argento, numero di serie `B00E…`) | Supportato: usato ogni giorno su un esemplare con firmware 4.1.3 |
| **Kindle di 5ª generazione** (2012, nero, numero di serie `9023…`) | Supportato: è il modello per cui è nato minios, con la stessa disposizione del disco e gli stessi tasti |
| **Kindle Touch, Paperwhite e successivi** | Non supportati: solo touch, firmware 5.x, schermo e disco diversi |
| **Kindle Keyboard e precedenti** | Non supportati: processore, schermo e disco diversi |

Prima dell'installazione il Kindle deve avere il firmware Amazon **4.1.x**. Per compilare serve un computer con Linux, Windows con WSL o macOS. Lectio è stato provato su un solo esemplare: l'installazione controlla la disposizione del disco e si ferma se il tuo Kindle è diverso.

## Rischi

**Installare Lectio sostituisce il software di sistema del Kindle e può renderlo inutilizzabile.** Prima di cominciare leggi tutta la guida `INSTALL.md`.

- **Kindle bloccato**: l'installazione riscrive la partizione di sistema. Se poi Lectio non si avvia *e* il disco USB non compare, per tornare indietro serve la modalità di ripristino USB del processore: sul Kindle 4 ci si entra senza aprirlo, ma riscrivere il backup da lì non è ancora stato provato.
- **Il backup è l'unica via di ritorno**: il backup completo del Kindle è l'**unico** modo per tornare al software Amazon, e vale solo per il tuo Kindle. Tienine due copie, una fuori dal computer.
- **Niente servizi Amazon**: non funzionano lo store, Whispersync, il Wi-Fi, i libri in formato Kindle (AZW, KFX) e i libri con DRM. Funzionano EPUB, MOBI, FB2, TXT e PDF senza DRM.
- **Batteria**: il sonno profondo è spento in partenza, perché sul Kindle 4 il risveglio senza il gestore di energia di Amazon a volte lo bloccava. La schermata di riposo compare lo stesso, ma la batteria dura giorni e non settimane. Il sonno profondo si può attivare dalle impostazioni, a tuo rischio.
- **Garanzia**: il jailbreak e la sostituzione del software di sistema sono fuori da ciò che Amazon supporta.

Installi Lectio a tuo rischio: il software è distribuito senza alcuna garanzia, come dice la licenza GPL-2.0.
