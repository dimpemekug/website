---
title: "Lo Studio"
description: "Lo Studio di Tonalis: forma d'onda, taglio, dissolvenze, zoom, misure di loudness e picco, ascolto A/B tra originale e convertito ed esportazione."
project: "tonalis"
order: 4
section: "Studio e tag"
---

Lo Studio lavora su un file alla volta. Serve a tagliare l'inizio e la fine, aggiungere dissolvenze, controllare il volume e ascoltare come suonerà il file dopo la conversione, prima di esportarlo.

## Aprire un file

- **File › Apri nello Studio…** (<kbd>⌘</kbd> <kbd>O</kbd>), o la stessa voce nel menu della barra dei menu.
- **Apri un file nello Studio…** sotto l'area della finestra principale, oppure trascinando un file nell'area tenendo premuto <kbd>⌥</kbd>.
- Doppio clic su una riga della coda, o **Apri nello Studio** dal suo menu contestuale.
- Dal Finder: **Apri con › Tonalis**, il servizio **Apri nello Studio di Tonalis**, o trascinando il file sull'icona di Tonalis nel Dock.

Ogni file si apre in una finestra a sé: anche un file trascinato su uno Studio già aperto si apre in un altro Studio, e quello aperto resta com'è. Si possono aprire anche i video: lo Studio ne usa l'audio.

## La barra in alto

- Il nome del file con formato, profondità, frequenza, canali e durata.
- **A · originale** e **B · convertito**: cosa ascolti, l'originale o il file come sarà dopo la conversione.
- Il menu del preset usato per il lato B e per l'esportazione.
- Il pulsante **Tag** (<kbd>⌘</kbd> <kbd>I</kbd>), che apre il pannello dei tag (vedi [Tag e copertina](/progetti/tonalis/docs/tag-e-copertina)).

## Forma d'onda e taglio

- **Un clic** sulla forma d'onda sposta la testina; la **barra spaziatrice** avvia e ferma l'ascolto.
- Il pulsante con le frecce accanto ad **Ascolta**, **Ripeti il tratto** (<kbd>L</kbd>), fa ripartire l'ascolto dall'inizio del tratto quando arriva alla fine. La scelta si ricorda per gli Studio successivi.
- Passando con il puntatore sulla forma d'onda compare il tempo in quel punto, al decimo di secondo; lo stesso succede mentre trascini maniglie e dissolvenze.
- **Le maniglie arancioni** ai lati segnano inizio e fine del tratto da tenere: trascinale, oppure scrivi i tempi nei campi **Inizio** e **Fine**, al decimo di secondo.
- Durante l'ascolto, <kbd>I</kbd> mette l'inizio alla testina e <kbd>O</kbd> la fine.
- Il menu con le forbici offre **Taglia i silenzi ai bordi** e **Tutto il file**.
- I tratti di silenzio ai bordi compaiono velati sulla forma d'onda.

### Dissolvenze

I menu **Entrata** e **Uscita** scelgono la durata della dissolvenza: spenta, 0,5, 1, 2, 3, 5 o 10 secondi. Puoi anche trascinare i pallini arancioni vicino alle maniglie.

### Annulla

<kbd>⌘</kbd> <kbd>Z</kbd> annulla le modifiche al taglio e alle dissolvenze, <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>Z</kbd> le ripristina. Un trascinamento conta come un passo solo.

### Zoom

I pulsanti con la lente in basso a destra, <kbd>⌘</kbd> <kbd>+</kbd> e <kbd>⌘</kbd> <kbd>−</kbd> ingrandiscono e rimpiccioliscono la forma d'onda: 1×, 2×, 4×, 8×, 16×, 32× e 64×. <kbd>⌘</kbd> <kbd>0</kbd> torna a tutto il file. Sul trackpad funzionano il pizzico e lo scorrimento orizzontale. Durante l'ascolto la vista segue la testina.

### Spostarsi con la tastiera

Il menu **Studio** raccoglie i comandi per muoversi senza mouse: <kbd>←</kbd> e <kbd>→</kbd> spostano la testina di 1 secondo, con <kbd>⇧</kbd> di 10 secondi; <kbd>↖</kbd> (il tasto Inizio, <kbd>fn</kbd> <kbd>←</kbd> sulle tastiere del Mac) la porta all'inizio del tratto. Mentre scrivi nei campi Inizio e Fine, lettere e frecce vanno al campo. L'elenco completo è in [Scorciatoie](/progetti/tonalis/docs/scorciatoie).

## Le misure

Sotto la forma d'onda tre riquadri descrivono il file:

- **Loudness integrato**, in LUFS, con la tacca dell'obiettivo del preset quando il preset normalizza.
- **Picco dei campioni**, in dBFS, con la tacca a −1 dBFS: sopra quel valore compare «Rischio di distorsione».
- **Silenzio ai bordi**: quanto silenzio c'è all'inizio e alla fine, con il pulsante **Taglia** che sposta le maniglie dove comincia e finisce il suono.

Sotto le barre di loudness e picco c'è una scala da −40 a 0, a passi di 10; sulla barra del picco è segnata la zona oltre −1 dBFS. Sul lato B le misure mostrano anche i valori dopo la conversione («dopo: −19,9 LUFS»).

### Normalizza questo file

Se il preset non normalizza, sotto il loudness compare **Normalizza questo file**: porta il volume a −16 LUFS con il picco sotto −1 dBFS, solo per il file aperto nello Studio. **Non normalizzare** torna indietro.

## Ascolto A/B

Con **B · convertito** Tonalis prepara una copia del file convertita con il preset scelto, compresi taglio, dissolvenze e normalizzazione, e la fa ascoltare al posto dell'originale. Passando da A a B senti la differenza: per esempio quanto perde un MP3 a 96 kbps, o come cambia il volume con il preset Podcast. La copia sta in una cartella temporanea dell'app e viene cancellata alla chiusura dello Studio.

## Esportare

In basso a sinistra c'è il formato che uscirà, a destra la stima del peso («circa 6,8 MB») e **Esporta…** (<kbd>⌘</kbd> <kbd>E</kbd>). Il pannello propone la cartella dell'originale e il nome dato dal preset. Il file esportato contiene il tratto scelto, con dissolvenze e preset applicati, e i tag del pannello Tag, anche se non li hai salvati nell'originale. Alla fine compare **Mostra nel Finder**.
