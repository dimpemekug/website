---
title: "Formati"
description: "I formati che Tonalis legge e scrive: AAC, Apple Lossless, FLAC, WAV, AIFF e MP3, con bitrate, profondità, frequenze, canali e tag di ciascuno."
project: "tonalis"
order: 9
section: "Riferimento"
---

## Formati in uscita

| Formato | Estensione | Qualità | Frequenze (kHz) | Canali |
| :--- | :--- | :--- | :--- | :--- |
| **AAC** | `.m4a` | 96, 128, 192, 256, 320 kbps; bitrate variabile | 22,05 · 32 · 44,1 · 48 | fino a 8 |
| **MP3** | `.mp3` | 96, 128, 160, 192, 256, 320 kbps; bitrate variabile | 32 · 44,1 · 48 | mono o stereo |
| **Apple Lossless** | `.m4a` | 16 o 24 bit | da 22,05 a 192 | fino a 8 |
| **FLAC** | `.flac` | 16 o 24 bit | da 22,05 a 192 | fino a 8 |
| **WAV** | `.wav` | 16, 24 o 32 bit | da 22,05 a 192 | fino a 8 |
| **AIFF** | `.aiff` | 16 o 24 bit | da 22,05 a 192 | fino a 8 |

Le frequenze dei formati senza perdita sono 22,05, 32, 44,1, 48, 88,2, 96, 176,4 e 192 kHz. Con **Come l'originale**, se la frequenza del file non è tra quelle del formato, Tonalis usa la più vicina (a pari distanza la più alta).

- **AAC e MP3** sono compressi con perdita: il file è più piccolo, ma una parte del suono si perde. Per la musica sull'iPhone vanno bene AAC a 256 kbps; per la massima compatibilità con vecchi lettori, MP3.
- **Apple Lossless e FLAC** sono compressi senza perdita: il suono resta identico all'originale e il file pesa di solito poco più della metà di un WAV. Apple Lossless è il formato di Musica sul Mac e sull'iPhone; FLAC è il più diffuso altrove.
- **WAV e AIFF** non sono compressi: sono i formati dei programmi di montaggio audio e video.

Gli MP3 sono creati con l'encoder LAME 4.0; gli altri formati con Core Audio, il motore audio di macOS.

## La stima del peso

Sotto il menu dei preset Tonalis stima quanto pesa un minuto convertito: «circa 1,9 MB al minuto». Per AAC e MP3 la stima viene dal bitrate. Per i formati senza perdita dipende anche da frequenza e canali: se il preset lascia la frequenza o i canali come l'originale, la stima suppone un audio da CD, 44,1 kHz stereo («circa … al minuto con audio da CD»). Per FLAC e Apple Lossless la stima conta una compressione al 60 % circa, che nella realtà cambia con la musica.

Nello Studio, accanto a **Esporta…**, la stima riguarda il file aperto e il tratto scelto.

## Formati in entrata

Tonalis legge i formati che legge macOS: WAV, AIFF, CAF, M4A (AAC e Apple Lossless), M4B, M4R, MP3, MP2, MP1, FLAC, AC3, E-AC3, AMR, AU, SD2, 3GP e altri.

Dai video **MOV, MP4 e M4V** prende solo l'audio: se può, ne copia la traccia senza ricodificarla, altrimenti la decodifica, e poi la converte come un file audio.

## I tag nei file convertiti

Con **Copia i metadati e la copertina** attiva nel preset, titolo, artista, album, artista dell'album, compositore, genere, anno, traccia e disco con i totali, BPM, commento, testo della canzone, copyright e copertina passano nel file convertito, in tutti i formati:

| Formato | Come sono scritti i tag |
| :--- | :--- |
| MP3 | ID3 |
| AAC e Apple Lossless (`.m4a`) | atomi di iTunes |
| FLAC | commenti Vorbis |
| WAV | LIST/INFO e ID3 |
| AIFF | ID3 |

Per cambiare i tag senza convertire, vedi [Tag e copertina](/progetti/tonalis/docs/tag-e-copertina).
