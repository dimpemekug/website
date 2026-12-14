---
title: "Home, libreria e cartelle"
description: "Come Lectio trova i libri sul Kindle e li mostra: la Home, le schede Recenti, Titolo e Autore, elenco o copertine, opzioni dei libri e Cartelle."
project: "lectio"
order: 3
section: "Funzionalità"
---

## Dove mettere i libri

Collega il Kindle al computer (vedi [Unità USB](/progetti/lectio/docs/impostazioni-usb-e-giochi/)) e copia i libri nella cartella **`books`**, anche in sottocartelle. Senza cavo, il [Trasferimento Wi-Fi](/progetti/lectio/docs/trasferimento-wi-fi/) mette i libri nella stessa cartella da un browser. Lectio in realtà cerca i libri su tutto il disco, fino a quattro livelli di cartelle, saltando `system`, `lectio-flash`, `minios-flash`, `usbnet` ed `extensions` e i file e le cartelle che iniziano con un punto.

- **Formati riconosciuti**: `.epub`, `.pdf`, `.mobi`, `.fb2` e `.txt`, senza DRM.
- Restano fuori `My Clippings.txt`, `I miei ritagli.txt` e `You are Jailbroken.txt`.
- La libreria tiene al massimo 512 libri.

### Copertine

Al primo avvio, e dopo ogni collegamento USB o trasferimento Wi-Fi con libri nuovi, Lectio crea le copertine e mostra **Preparo le copertine**, con una barra di avanzamento. Con **Indietro** («Più tardi») si ferma dopo il libro in corso: gli altri mostrano il nome del file finché la prossima scansione non crea la loro copertina.

Per gli EPUB la copertina è quella dichiarata nei metadati del libro, così un libro che si apre con un frontespizio mostra comunque la copertina vera; per gli altri formati è la prima pagina. Titolo e autore vengono dai metadati; senza titolo resta il nome del file.

## Home

La Home mostra il libro che stai leggendo: la copertina, il titolo, l'autore, la percentuale letta e una barra di avanzamento. Come li dispone dipende dal [tema](/progetti/lectio/docs/impostazioni-usb-e-giochi/#temi): nel tema Codex è un frontespizio con il giorno, nel Classico una scheda grigia, nel Tattico la copertina su tutta la larghezza con il giorno e il numero di libri, in lettura e finiti. Poi il menu:

- **Continua a leggere** (solo se hai già aperto un libro)
- **Libreria**
- **Cartelle**
- **Trasferimento Wi-Fi**: vedi [Trasferimento Wi-Fi](/progetti/lectio/docs/trasferimento-wi-fi/)
- **Giochi**
- **Impostazioni**

Su e giù scelgono, il centro apre; **Menu** porta alle Impostazioni. Se non hai ancora aperto nessun libro, al posto della copertina compare «Nessun libro iniziato».

All'avvio la Home compare subito con i libri dell'ultima scansione; subito dopo Lectio controlla il disco e ridisegna la schermata solo se i libri sono cambiati.

## Libreria

La **Libreria** ha tre schede:

| Scheda | Ordine |
|---|---|
| **Recenti** | prima i libri aperti, dal più recente; poi gli altri, dal file più nuovo |
| **Titolo** | in ordine alfabetico |
| **Autore** | per autore, poi per titolo; i libri senza autore in fondo |

- Nella vista a elenco, **sinistra** e **destra** cambiano scheda. Dalla prima riga, **su** porta il cursore sulle schede: lì sinistra e destra cambiano scheda e il centro **inverte** l'ordine (la freccia accanto al nome della scheda indica il verso).
- Accanto a ogni libro compaiono la percentuale letta o **Finito**.
- **Vista**: in Impostazioni › **Vista libreria** scegli **Elenco** o **Copertine**. Nella griglia di copertine le frecce si muovono tra le copertine, e ogni libro iniziato ha una barra di avanzamento sotto la copertina.
- **Gruppi**: nelle schede Titolo e Autore, **Indietro** raccoglie i libri per lettera iniziale o per autore, con il numero di libri accanto; il centro apre il gruppo. Nella scheda Recenti, Indietro torna alla Home.
- I tasti pagina avanti e indietro scorrono una pagina di libri alla volta.

La scheda e l'ordine scelti restano salvati.

### Opzioni di un libro

**Menu** su un libro apre le sue opzioni:

- **Apri**
- **Informazioni**: titolo, autore, formato e dimensione del file, posizione sul disco, quanto è letto e, se sono già contate, le pagine con le impostazioni di testo attuali.
- **Segna come finito** / **Segna come non finito**
- **Togli dai recenti** (solo per i libri già aperti): toglie il libro dalla scheda Recenti e dimentica la posizione di lettura.
- **Elimina**: dopo la conferma («Eliminare il libro?») cancella il file e quello che Lectio teneva su quel libro, copertina compresa.

## Cartelle

**Cartelle** mostra il disco come un esplora file: cartelle prima, poi i file in ordine di nome. Sotto ogni libro c'è l'autore; sotto gli altri file il formato e la dimensione; sotto le cartelle **Cartella** o **Cartella protetta**.

- Il centro entra in una cartella o apre un libro; su un file che non è un libro mostra le informazioni (formato, dimensione, posizione e data di modifica).
- **Indietro** risale alla cartella superiore; dalla radice torna alla Home.
- **Menu** su un libro apre le stesse opzioni della Libreria. Su un altro file offre **Informazioni** ed **Elimina**; su una cartella **Elimina la cartella**, che chiede conferma con il numero di file contenuti. I libri dentro escono dalla libreria con i loro dati.
- **`lectio-flash`** e **`.lectio`** non si possono eliminare: Lectio mostra «Cartella protetta» e ricorda che lì tiene il backup e le immagini di ripristino.

I tasti di ogni schermata sono riassunti in [Tasti](/progetti/lectio/docs/tasti/).
