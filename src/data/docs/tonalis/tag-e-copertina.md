---
title: "Tag e copertina"
description: "Come Tonalis legge e scrive i tag: il pannello dello Studio, la finestra Tag per un album intero, i tag dal nome del file, la numerazione e la copertina."
project: "tonalis"
order: 5
section: "Studio e tag"
---

Tonalis gestisce i tag in due modi: li porta nei file convertiti (vedi [Preset](/progetti/tonalis/docs/preset)) e li modifica nei file che hai già, senza convertirli. Tutto avviene sul Mac: non c'è nessuna ricerca dei tag in rete.

## I campi

- **Brano**: Titolo, Artista, Album, Artista dell'album, Compositore, Genere, Anno, Traccia «di» tracce in tutto, Disco «di» dischi in tutto, BPM.
- **Altro**: Commento, Testo della canzone, Copyright.
- **Copertina**.

## Dove si salvano

Tonalis riscrive i tag senza toccare l'audio in **MP3, M4A, FLAC, WAV e AIFF**:

- negli MP3 scrive tag ID3v2.4 e aggiorna il vecchio tag ID3v1, se il file lo aveva;
- i tag che Tonalis non gestisce (per esempio ReplayGain o MusicBrainz) restano nel file, come le etichette del Finder e la data di creazione.

Gli altri formati (M4B, video e quelli meno comuni) si leggono soltanto: i loro tag passano nei file convertiti, ma non si salvano nell'originale. Nella finestra Tag questi file hanno un'icona che lo segnala.

Limiti noti: i frame ID3 compressi o cifrati si perdono riscrivendo il file; i tag APEv2 restano come sono.

## Nello Studio

Il pulsante **Tag** (<kbd>⌘</kbd> <kbd>I</kbd>) apre a destra il pannello con i tag del file aperto.

- **Salva nel file** (<kbd>⌘</kbd> <kbd>S</kbd>) scrive i tag nel file, senza ricodificare l'audio.
- **Annulla le modifiche** rimette i tag com'erano nel file.
- **Ripristina l'originale** rimette il file com'era prima del primo salvataggio.
- Esportando, il file esportato prende i tag del pannello, anche se non li hai salvati.

Chiudere lo Studio con tag non salvati non chiede conferma: le modifiche si perdono.

## La finestra Tag

Per più file insieme, per esempio un album intero, apri la finestra Tag:

- **File › Modifica i tag…** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>T</kbd>);
- il servizio **Modifica i tag con Tonalis** del Finder;
- **Modifica i tag** nel menu contestuale di un file convertito, nella coda.

Trascina nella finestra file o cartelle intere, oppure usa **Aggiungi file…**. A sinistra c'è l'elenco con la miniatura della copertina, numero di traccia, titolo, artista, album e nome del file; a destra i tag dei file scelti. Un clic sull'intestazione di una colonna ordina l'elenco (per traccia: prima tutte quelle del disco 1, poi del disco 2); con il clic destro sull'intestazione puoi mostrare anche le colonne **Genere** e **Anno**.

### Più file insieme

Scegli più file con <kbd>⌘</kbd> o <kbd>⇧</kbd> e un clic. Dove i file hanno valori diversi, il campo mostra «Valori diversi»; un campo che scrivi vale per tutti i file scelti. Gli altri campi restano com'erano in ogni file.

Nella barra degli strumenti:

- **Tag dal nome del file**: riempie i tag dei file scelti dal loro nome, secondo uno schema: «Traccia - Titolo», «Traccia Titolo», «Traccia. Titolo», «Artista - Titolo», «Traccia - Artista - Titolo» o «Artista - Album - Traccia - Titolo». Traccia e anno devono essere cifre; i file il cui nome non segue lo schema restano come sono.
- **Numera le tracce**: numera i file scelti nell'ordine dell'elenco, 1, 2, 3…, e scrive il totale. Se hai ordinato l'elenco per una colonna, conta quell'ordine.
- **Annulla le modifiche**: rimette i tag dei file scelti com'erano.
- **Salva** (<kbd>⌘</kbd> <kbd>S</kbd>): scrive nei file i tag modificati.

Con il clic destro su un file: **Mostra nel Finder**, **Apri nello Studio**, **Annulla le modifiche**, **Ripristina l'originale** e **Togli dall'elenco** (anche con <kbd>⌫</kbd>). Se togli file con modifiche non salvate, Tonalis chiede conferma.

## La copertina

Nel riquadro **Copertina** vedi l'immagine con le sue dimensioni e il peso. Per cambiarla:

- trascina un'immagine sul riquadro, oppure usa **Scegli…**;
- dal menu accanto: **Incolla**, **Ridimensiona** a 600 × 600, 1400 × 1400 o 3000 × 3000 px (l'immagine non viene mai ingrandita), **Salva copertina…** in un file, **Togli la copertina**.

Con più file scelti, la copertina nuova va in tutti; se avevano copertine diverse, il riquadro lo dice.

## Ripristina l'originale

La prima volta che salvi i tag di un file, Tonalis ne tiene una copia nel proprio contenitore. **Ripristina l'originale** la rimette al suo posto finché lo Studio o l'app restano aperti; alla chiusura la copia viene cancellata e da quel momento i tag si cambiano come tutti gli altri.

Il salvataggio prepara il file nuovo in una cartella temporanea e poi lo copia sopra il vecchio: per il Finder resta lo stesso file, con le sue etichette e i suoi alias.
