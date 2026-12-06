---
title: "Tonalis"
seoTitle: "Tonalis: convertitore audio per Mac (MP3, AAC, FLAC)"
applicationCategory: "MultimediaApplication"
seoDescription: "Converti l'audio sul Mac in MP3, AAC, FLAC, WAV e AIFF, con preset, volume normalizzato, tag e cartelle sorvegliate. Gratuita e senza pubblicità."
description: "Convertitore audio per Mac: trascini file o cartelle, scegli un preset e hai MP3, AAC, Apple Lossless, FLAC, WAV o AIFF, con volume normalizzato, tag e copertina, più uno Studio e le cartelle sorvegliate. Gratuita, senza pubblicità né acquisti in-app."
pubDatetime: 2026-12-04T00:00:00+01:00
draft: false
tags: ["macOS", "desktop", "audio", "privacy"]
storeStatus: "coming-soon"
privacyDataTypes: "i file audio e video che scegli di convertire, di aprire nello Studio o di cui vuoi modificare i tag, i loro metadati (titolo, artista, album, copertina e gli altri tag), i file che arrivano nelle cartelle sorvegliate, i file creati o modificati su tua richiesta, le preferenze e i preset dell'app"
privacyStorageNote: "I file vengono letti, analizzati e convertiti interamente sul Mac: Tonalis non si collega a Internet e nessun dato arriva allo sviluppatore. Preferenze, preset e cartelle autorizzate restano nel contenitore dell'app."
privacyUpdatedAt: "4 dicembre 2026"
privacyUrl: "/progetti/tonalis/privacy/"
---

## Cos'è Tonalis

Tonalis converte i file audio sul Mac. Li trascini nella finestra, scegli un preset e ritrovi i file convertiti accanto agli originali o nella cartella che preferisci, senza mai sovrascrivere quelli che ci sono già. Per un file solo c'è lo Studio, dove tagli, aggiungi le dissolvenze e ascolti il risultato prima di esportarlo. Tutto avviene sul Mac: Tonalis non si collega a Internet.

## Funzionalità principali

- **Trascina e converti**: file singoli o cartelle intere, sottocartelle comprese, convertiti qualche file alla volta; la coda mostra l'avanzamento e il tempo rimanente, con i filtri per trovare i file da fare, non riusciti o completati, gli errori con Riprova, quanto pesa ogni file rispetto all'originale e lo spazio risparmiato; i file convertiti si trascinano nel Finder o in un'altra app
- **Avvio automatico o manuale**: i file partono appena li rilasci, oppure aspettano il pulsante Converti, così ne aggiungi altri e cambi formato prima di cominciare
- **Sei formati in uscita**: AAC, Apple Lossless, FLAC, WAV, AIFF e MP3 (con l'encoder LAME); in entrata i formati che legge macOS e l'audio dei video MOV, MP4 e M4V
- **Qualità a scelta**: bitrate costante o variabile, frequenza, profondità in bit e canali, da mono a stereo; con la stima di quanto pesa un minuto convertito
- **Preset pronti**: iPhone e Musica, Podcast, Archivio senza perdita, Massima compatibilità e Montaggio video, più quelli che crei tu
- **Volume giusto**: normalizzazione al loudness che scegli (da −24 a −9 LUFS, misurato secondo EBU R128) senza far salire il picco oltre −1 dBFS, e taglio dei silenzi all'inizio e alla fine
- **Nomi dei file a pezzi**: nome originale, data, nome del preset, formato, tag come traccia, artista e titolo, e testo libero
- **Studio**: forma d'onda con inizio, fine e dissolvenze da trascinare o da scrivere, zoom fino a 64×, ascolto ripetuto del tratto, Annulla, loudness integrato, picco e silenzi ai bordi; ascolto A/B tra l'originale e il risultato del preset prima di esportare
- **Tag e copertina**: titolo, artista, album, traccia, disco, compositore, BPM, testo della canzone e copertina passano nel file convertito, in tutti i formati
- **Modifica dei tag senza convertire**: in MP3, M4A, FLAC, WAV e AIFF, senza toccare l'audio e con Ripristina l'originale; un album intero insieme, in un elenco con le copertine e le colonne ordinabili, con la numerazione delle tracce e i tag presi dal nome del file
- **Regole sui tag nei preset**: per esempio «Genere diventa Podcast» o l'album preso dal nome della cartella
- **Cartelle sorvegliate**: i file audio che arrivano in una cartella si convertono da soli con il preset di quella cartella; Tonalis aspetta che la copia sia finita, mostra quanti file ha convertito ogni cartella, e gli originali restano, vanno da parte o nel Cestino
- **Sempre a portata di mano**: icona nella barra dei menu, «Converti con Tonalis», «Apri nello Studio di Tonalis» e «Modifica i tag con Tonalis» nel menu contestuale del Finder, avanzamento sull'icona nel Dock e una notifica a fine lavoro
- **Privata**: nessun account e nessuna connessione a Internet; le cartelle a cui Tonalis può accedere sono elencate nelle Impostazioni e le togli con un clic
- **Tema chiaro, scuro o di sistema**: interfaccia in italiano e in inglese
- **Nessun abbonamento**: gratuita, senza pubblicità e senza acquisti in-app

## Piattaforme

Disponibile su **macOS** 26 Tahoe o successivo, solo per Mac con chip Apple (Apple silicon).

## Licenza di LAME

Tonalis crea i file MP3 con [LAME](https://lame.sourceforge.io/) 4.0, distribuito con la licenza GNU LGPL e incluso nell'app come libreria a parte. È compilato dal [sorgente originale](https://downloads.sourceforge.net/project/lame/lame/4.0/lame-4.0.tar.gz) con piccole modifiche che correggono solo gli avvisi del compilatore e dell'analizzatore statico, senza cambiare il funzionamento: le trovi nel file [tonalis-changes.patch](/en/projects/tonalis/tonalis-changes.patch), da applicare con `patch -p1` nella cartella `lame-4.0`. Il testo della licenza è nell'app, in Aiuto › Licenza di LAME.
