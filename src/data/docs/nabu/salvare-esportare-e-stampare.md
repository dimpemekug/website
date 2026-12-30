---
title: "Salvare, esportare e stampare"
description: "I formati di esportazione di Nabu: PDF ridotto, per il web, PDF/A e accessibile, immagini, Word, Markdown, HTML, Excel e CSV, e la stampa a libretto."
project: "nabu"
order: 14
section: "Salvare"
---

## Salvare

Nabu salva nel file che hai aperto. Con **Ottimizza per il web** acceso nelle [impostazioni](/progetti/nabu/docs/impostazioni), anche il salvataggio scrive un PDF che mostra la prima pagina mentre il resto si scarica; i file firmati e quelli con password non vengono ottimizzati.

## Esporta

**Esporta…** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>E</kbd> sul Mac; su iPhone e iPad nella prima fila del menu del titolo) scrive un file nuovo e lascia com'è l'originale. Prima scegli il **Formato**. In tutti i formati le aree segnate da oscurare escono già oscurate.

### PDF

| Opzione | Cosa fa |
| :--- | :--- |
| **Unisci le annotazioni alle pagine** | Le annotazioni diventano parte della pagina e non si possono più spostare |
| **Riduci dimensioni file** | Porta le immagini a 150 ppi e le salva in JPEG, solo dove il file diventa più piccolo; sul Mac mostra la dimensione attuale |
| **Ottimizza per il web** | La prima pagina si vede mentre il resto si scarica; non vale per i file con password |
| **Rendi ricercabile il testo scansionato (OCR)** | Riconosce il testo delle pagine che non ne hanno |
| **Rendi accessibile** | Aggiunge la struttura per VoiceOver e gli altri lettori di schermo |
| **Salva come PDF/A per l'archiviazione** | Scrive un PDF/A-2b, adatto alla conservazione: toglie allegati, script e contenuti multimediali e non ha password |
| **Togli le informazioni nascoste** | Come [Togli informazioni nascoste](/progetti/nabu/docs/oscurare-e-proteggere), ma i commenti restano |

All'inizio sono tutte spente; quelle che usi sempre si accendono nelle [impostazioni](/progetti/nabu/docs/impostazioni) (le prime quattro, su Mac, iPhone e iPad).

**Rendi accessibile** chiede anche la **Lingua del documento** (proposta da Nabu) e le **Descrizioni delle immagini**, il testo che VoiceOver legge al posto di ogni immagine. **Suggerisci** e **Suggerisci tutte** le scrivono con Apple Intelligence sul dispositivo, da macOS e iOS 27 sui modelli che sanno guardare le immagini. **Dichiara PDF/UA** segna il file come conforme allo standard per l'accessibilità, e un elenco mostra cosa manca ancora.

### PDF di immagini

Ogni pagina diventa un'immagine: niente più testo da copiare, utile per mandare un documento che non deve essere modificato. Risoluzione 150, 200, 300 (all'inizio) o 600 dpi, **Compressione** JPEG (file più piccolo) o **Senza perdita**, e **Scala di grigi**.

### Immagini

Un'immagine per pagina, in **PNG** (all'inizio), **JPEG**, **TIFF** o **HEIC**, a 72, 150 (all'inizio), 300 o 600 dpi. In **Pagine** scegli tutte o un intervallo come `1-3, 5`. I file si chiamano come il documento con il numero della pagina; su iPhone e iPad finiscono in una cartella.

### Documento di testo

Il testo del documento in **Word** (all'inizio), **HTML**, **Markdown** o **Testo semplice**, con titoli, grassetto e corsivo, elenchi, tabelle e immagini. Intestazioni, piè di pagina e numeri di pagina restano fuori.

### Tabelle

Le tabelle del documento in una **Cartella di lavoro Excel** (all'inizio), un foglio per tabella, con numeri, percentuali e date come valori veri; oppure in **CSV**, un file per tabella, raccolti in un archivio .zip se sono più d'una. Una tabella che continua nella pagina dopo resta una tabella sola. Le scansioni vanno prima riconosciute con l'OCR.

Sul Mac puoi esportare anche una sola tabella: fai clic con il tasto destro sopra di essa e scegli **Esporta tabella in Excel…** o **Esporta tabella in CSV…**.

### Riepilogo delle annotazioni

Vedi [Annotazioni e commenti](/progetti/nabu/docs/annotazioni-e-commenti).

### Altri file nuovi

- Per dividere il documento in più PDF c'è **Dividi documento…** (vedi [Pagine e contenuti](/progetti/nabu/docs/pagine-e-contenuti)).
- Il rapporto di un confronto si esporta in PDF o CSV (vedi [Confrontare due versioni](/progetti/nabu/docs/confrontare-due-versioni)).
- Per ridurre, salvare in PDF/A o proteggere tanti PDF insieme, sul Mac c'è l'[elaborazione in serie](/progetti/nabu/docs/elaborazione-in-serie).

## Stampare

**Stampa…** (<kbd>⌘</kbd> <kbd>P</kbd>) usa la stampa di sistema. **Layout di stampa…** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>P</kbd>; su iPhone e iPad **Stampa…** nel menu del titolo) prepara i fogli in modi che la stampa di sistema non fa:

- **Layout**: **Una pagina per foglio**, 2, 4 o 6 pagine per foglio, **Libretto**, **Poster su 4 fogli** o **Poster su 9 fogli**;
- **Pagine**: tutte, solo le dispari o solo le pari;
- **Stampa le annotazioni** (acceso all'inizio);
- **Carta**: A4 o Letter (USA), proposta in base alla tua regione.

Il **libretto** mette le pagine in modo che, stampato fronte e retro girando sul lato corto e piegato a metà, si legga in ordine; le pagine vengono completate fino a un multiplo di quattro. Il conto dei fogli si aggiorna mentre scegli. Il risultato si stampa o si salva come PDF.
