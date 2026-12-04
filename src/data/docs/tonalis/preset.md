---
title: "Preset"
description: "I preset di Tonalis: i cinque che arrivano con l'app, come crearne di nuovi, normalizzazione del volume, taglio dei silenzi, regole sui tag e nomi dei file."
project: "tonalis"
order: 3
section: "Conversione"
---

Un preset è una ricetta di conversione: formato, qualità, elaborazione del suono, tag e nome del file. Lo usano la finestra principale (menu **Converti in**), lo Studio e le cartelle sorvegliate. I preset si modificano in **Impostazioni › Preset**.

## I preset predefiniti

| Preset | Formato | Qualità | Altro |
| :--- | :--- | :--- | :--- |
| **iPhone e Musica** | AAC | 256 kbps | frequenza e canali dell'originale |
| **Podcast** | MP3 | 128 kbps | 44,1 kHz, mono, normalizzato a −16 LUFS, silenzi tolti, regola «Genere diventa Podcast» |
| **Archivio senza perdita** | FLAC | 24 bit | frequenza e canali dell'originale |
| **Massima compatibilità** | MP3 | 320 kbps | 44,1 kHz, stereo |
| **Montaggio video** | WAV | 24 bit | 48 kHz, stereo |

I predefiniti si possono modificare e rinominare, ma non eliminare: **Ripristina i valori originali**, in fondo all'editor, li riporta com'erano.

## Creare, eliminare e ordinare

- Il pulsante **+** sotto l'elenco crea un nuovo preset copiando quello scelto («Podcast copia»).
- Il pulsante **−** elimina il preset scelto (solo quelli creati da te).
- Trascina i preset nell'elenco per cambiarne l'ordine, che è lo stesso del menu **Converti in**.

Ogni modifica si salva subito. In cima all'editor scegli il simbolo del preset e il nome.

## Formato

- **Formato**: AAC, Apple Lossless, FLAC, WAV, AIFF o MP3.
- **Bitrate** (AAC e MP3): da 96 a 320 kbps. **Bitrate variabile (VBR)** lascia che il bitrate cambi con la musica, intorno al valore scelto.
- **Profondità** (formati senza perdita): 16 o 24 bit; il WAV anche 32 bit.
- **Frequenza**: **Come l'originale** oppure un valore fisso tra quelli che il formato sa scrivere. Se la frequenza dell'originale non è tra queste, Tonalis usa la più vicina.
- **Canali**: **Come l'originale**, **Stereo** o **Mono**. L'MP3 arriva al massimo a due canali.

Cambiando formato, i valori che il nuovo formato non accetta passano al più vicino tra quelli possibili. I valori di ogni formato sono in [Formati](/progetti/tonalis/docs/formati).

## Elaborazione

### Normalizza il volume

Con **Normalizza il volume** acceso, Tonalis misura il loudness integrato del file (secondo EBU R128, in LUFS) e alza o abbassa il volume per arrivare al valore scelto con il cursore **Loudness**: da −24 a −9 LUFS, a passi di 1. All'accensione il valore è −16 LUFS, quello usato di solito per i podcast.

Il guadagno si ferma prima che il picco dei campioni superi **−1 dBFS**: Tonalis non comprime né limita il suono. Un file con picchi molto alti può quindi restare sotto il loudness scelto. Lo [Studio](/progetti/tonalis/docs/studio) mostra il loudness e il picco prima e dopo.

### Togli i silenzi all'inizio e alla fine

Toglie il silenzio ai bordi del file: tutto ciò che sta sotto −50 dBFS prima del primo suono e dopo l'ultimo, lasciando 0,05 secondi di margine. Il silenzio nel mezzo del file resta.

## Tag

**Copia i metadati e la copertina** porta nel file convertito i tag dell'originale: titolo, artista, album, traccia, disco, compositore, BPM, testo della canzone, copertina e gli altri. Funziona in tutti i formati di uscita.

### Regole sui tag

Le regole cambiano i tag di ogni file convertito con il preset, anche dal Finder e dalle cartelle sorvegliate. Con **Aggiungi regola** compare una riga con tre parti: il campo, l'azione e, se serve, il valore.

- **diventa**: il campo prende il testo che scrivi accanto, per esempio «Genere diventa Podcast».
- **prende il nome della cartella**: il campo prende il nome della cartella che contiene il file, per esempio l'album dalla cartella «Live 2024». Non vale per i campi numerici.
- **si toglie**: il campo viene svuotato. Per la **Copertina** è l'unica azione possibile.

Le regole si applicano in ordine: se due toccano lo stesso campo, vince l'ultima. Il pulsante a destra di ogni riga la toglie.

## Nome del file

I **Pezzi** compongono il nome del file convertito. Si aggiungono con **+** e si tolgono con la crocetta:

- **Nome originale**: il nome del file di partenza, senza estensione.
- **Data**: la data della conversione, nella forma 2026-12-04.
- **Nome del preset** e **Formato** (per esempio «MP3»).
- **Tag**: Traccia, Disco, Artista, Titolo, Album, Artista dell'album, Anno, Genere. La traccia ha sempre due cifre («03»); senza titolo si usa il nome originale; gli altri tag mancanti restano vuoti.
- I separatori **Trattino basso «_»**, **Trattino «-»** (con uno spazio prima e dopo) e **Spazio**.

La riga **Esempio** mostra il risultato con un file di prova. I caratteri «/» e «:» diventano «-». L'estensione viene dal formato.
