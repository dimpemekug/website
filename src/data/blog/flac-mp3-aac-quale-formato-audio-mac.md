---
title: "FLAC, MP3 o AAC: quale formato audio scegliere sul Mac"
description: Un album in FLAC che Musica non apre, una chiavetta per l'auto che legge solo MP3, un archivio da conservare senza perdite. Le differenze tra AAC, MP3, Apple Lossless, FLAC e WAV, quale usare caso per caso e come convertire sul Mac senza perdere qualità.
seoDescription: "Differenze tra AAC, MP3, FLAC, Apple Lossless e WAV: quale formato audio usare sul Mac per iPhone, archivio, auto e montaggio, e come convertire senza perdite."
pubDatetime: 2026-12-04T08:00:00Z
related:
  - tagliare-video-senza-ricodifica-mac
  - convertire-heic-jpeg-mac-iphone
  - vecchio-kindle-senza-kindle-store-2026
relatedProjects:
  - tonalis
sources:
  - title: "RFC 9639: Free Lossless Audio Codec (FLAC)"
    publisher: "IETF"
    url: "https://www.rfc-editor.org/rfc/rfc9639.html"
  - title: "mp3"
    publisher: "Fraunhofer IIS"
    url: "https://www.iis.fraunhofer.de/en/ff/amm/consumer-electronics/mp3.html"
  - title: "Convert a song to a different file format on your Mac with the Apple Music app"
    publisher: "Apple"
    url: "https://support.apple.com/en-us/108961"
  - title: "About lossless audio in Apple Music"
    publisher: "Apple"
    url: "https://support.apple.com/en-us/118295"
  - title: "Lossless audio and ultra-low latency audio come to AirPods Max"
    publisher: "Apple"
    url: "https://www.apple.com/newsroom/2025/03/lossless-audio-and-ultra-low-latency-audio-come-to-airpods-max/"
tags:
  - macos
  - audio
  - content-creation
draft: false
---

Hai comprato un album in FLAC da un sito di musica indipendente e l'app Musica del Mac lo ignora. Devi preparare una chiavetta per l'autoradio, che legge solo MP3. Vuoi digitalizzare i vecchi CD una volta sola, senza doverlo rifare tra dieci anni. Sono tre problemi diversi con la stessa domanda dietro: quale formato audio usare. La risposta dipende da dove ascolterai i file, e da una regola semplice da ricordare: la qualità persa in una conversione non torna più.

<figure>
  <img
    src="https://images.unsplash.com/photo-1484704849700-f032a568e944?w=1200&q=80"
    alt="Cuffie con padiglioni in metallo e archetto in pelle marrone appoggiate su un tavolo, con il cavo in primo piano"
    width="1200"
    height="800"
  />
  <figcaption class="text-center">
    Lo stesso brano può pesare 2 MB o 10 MB al minuto: la differenza è nel formato, non sempre nell'ascolto.
  </figcaption>
</figure>

## Tre famiglie di formati

I formati audio più diffusi si dividono in tre gruppi, e conviene ragionare prima sul gruppo che sul nome.

1. **Compressi con perdita: AAC e MP3.** Tolgono le parti del suono che l'orecchio percepisce meno, e così riducono molto il peso. Un minuto in AAC a 256 kbps occupa circa 1,9 MB. Quello che viene tolto non si recupera.
2. **Compressi senza perdita: Apple Lossless e FLAC.** Funzionano come un file ZIP per l'audio: il file è più piccolo, ma una volta decompresso il suono è identico, bit per bit, all'originale. Di solito pesano poco più della metà di un WAV, a seconda della musica.
3. **Non compressi: WAV e AIFF.** Contengono l'audio così com'è. Un minuto di audio da CD, 44,1 kHz a 16 bit in stereo, occupa circa 10 MB.

AAC e Apple Lossless usano entrambi l'estensione `.m4a`: dal nome del file non si capisce se c'è stata perdita, bisogna guardare il formato nelle informazioni del file.

## Quale scegliere, caso per caso

1. **Per ascoltare con iPhone e Musica: AAC a 256 kbps.** È il formato dei brani dell'iTunes Store e quello che Musica usa per impostazione predefinita quando importa un CD. Per quasi tutti è indistinguibile dall'originale, e una libreria intera sta comodamente sul telefono. Se lo spazio non è un problema, Apple Lossless funziona ovunque nell'ecosistema Apple.
2. **Per l'archivio: FLAC o Apple Lossless.** È la copia da cui partirai per tutte le conversioni future. FLAC è il formato senza perdita più diffuso fuori dal mondo Apple ed è aperto: da dicembre 2024 è anche uno standard dell'IETF, l'RFC 9639, che ne garantisce la leggibilità nel tempo. Apple Lossless ha lo stesso suono ed entra direttamente in Musica.
3. **Per l'auto e i vecchi lettori: MP3.** Lo legge praticamente tutto, dall'autoradio di quindici anni fa alla cornice digitale. Dal 23 aprile 2017 Fraunhofer e Technicolor hanno chiuso il programma di licenze dell'MP3, che ormai si può usare senza pensieri. A 256 o 320 kbps la differenza con l'AAC, in auto, non si sente.
4. **Per il montaggio: WAV o AIFF.** I programmi di montaggio audio e video lavorano meglio con file non compressi, spesso a 48 kHz e 24 bit, la frequenza standard del video. Pesano molto, ma servono solo durante il lavoro.

## Il caso del FLAC sul Mac

Musica, l'app di Apple, non importa i file FLAC: li ignora senza nemmeno un messaggio di errore. Di conseguenza non li sincronizza sull'iPhone. Esistono lettori di terze parti che leggono il FLAC, ma se vuoi tenere tutta la musica in Musica la strada più pulita è convertire il FLAC in Apple Lossless. Sono due formati senza perdita, quindi il passaggio non toglie nulla: il suono resta identico, cambia solo il contenitore.

## Le regole per non perdere qualità

1. **Non si torna indietro.** Convertire un MP3 in FLAC o in WAV non migliora niente: lo dice anche Apple nelle sue istruzioni. Il file diventa più grande, ma contiene lo stesso suono impoverito di prima.
2. **Evita i passaggi da un formato con perdita all'altro.** Da MP3 ad AAC, o da AAC a MP3 a bitrate più basso, ogni conversione aggiunge le sue perdite a quelle precedenti.
3. **Parti sempre dalla copia migliore.** Se hai un originale senza perdita, converti da quello. Apple stessa consiglia di reimportare la musica dalla fonte originale invece di convertire un file già compresso.
4. **Ricorda il Bluetooth.** Le AirPods, come le Beats senza fili, ricevono l'audio in AAC attraverso il Bluetooth, che non trasmette audio senza perdita. Le AirPods Max con USB-C riproducono l'audio senza perdita, fino a 24 bit e 48 kHz, ma solo collegate con il cavo, grazie a un aggiornamento dell'aprile 2025. Un archivio in FLAC ha senso lo stesso, ma in cuffia senza fili la differenza non arriva alle orecchie.
5. **Controlla i tag.** Titolo, artista, album, numero di traccia e copertina devono passare nel file convertito, altrimenti ti ritrovi con una libreria di «Traccia 01» senza immagini.

> **Suggerimento:** prima di convertire tutta la libreria, fai una prova alla cieca. Converti in AAC a 256 kbps un brano che conosci bene, chiedi a qualcuno di farti ascoltare in ordine casuale l'originale e la copia con le tue cuffie, e prova a indovinare. Se non ci riesci, hai trovato il formato giusto per l'ascolto quotidiano, e risparmi gran parte dello spazio.

## Come convertire sul Mac

Musica sa convertire i brani della sua libreria: in Musica › Impostazioni › File › Impostazioni di importazione scegli il formato (AAC, AIFF, Apple Lossless, MP3 o WAV), poi selezioni i brani e usi Archivio › Converti › Crea versione. Va bene per qualche brano, ma ha dei limiti: lavora solo sui file già nella libreria, non apre i FLAC e usa un solo formato alla volta, quello delle impostazioni di importazione.

Per cartelle intere, FLAC compresi, serve un convertitore. [Tonalis](/progetti/tonalis/), per esempio, è un convertitore audio per Mac: trascini la cartella di un album, scegli tra AAC, MP3, Apple Lossless, FLAC, WAV e AIFF e i file convertiti finiscono accanto agli originali, con tag e copertina, senza sovrascrivere niente. Prima di convertire puoi ascoltare il risultato e confrontarlo con l'originale. Lo stesso principio vale per i video: come spiegato nella guida su [come tagliare un video senza ricodifica](/posts/tagliare-video-senza-ricodifica-mac/), meno volte si ricodifica, meglio è.

## Cosa tenere a mente

Non esiste un formato migliore in assoluto, ma una buona abitudine sì: tieni una copia senza perdita di ciò a cui tieni, in FLAC o Apple Lossless, e ricava da quella le versioni compresse per il telefono, l'auto o la chiavetta. Le cuffie, gli altoparlanti e i servizi cambieranno, e da un archivio senza perdita potrai sempre ottenere il formato che servirà domani. Da un MP3, invece, non si torna indietro.
