---
title: "Trasferimenti"
description: "La coda dei trasferimenti di Portus: pausa e ripresa, file che esistono già, limite di velocità, verifica con SHA-256, background su iPhone e iPad e notifiche."
project: "portus"
order: 5
section: "Trasferimenti"
---

Caricamenti, scaricamenti e copie tra server passano tutti dalla coda dei **Trasferimenti**. Sul Mac il pannello si apre con **Vista › Mostra trasferimenti** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>T</kbd>) e, all'inizio, si apre da solo quando parte un trasferimento; su iPad con il pulsante **Trasferimenti**, su iPhone in un foglio. Il pulsante mostra un anello di avanzamento mentre i trasferimenti sono in corso.

## La coda

- Partono **3 trasferimenti alla volta**, ognuno con la sua connessione; il numero si cambia da 1 a 8 in **Impostazioni › Trasferimenti**.
- Le cartelle si trasferiscono con tutto il contenuto, ricreando le sottocartelle.
- In alto: **Riprendi tutto**, **Metti tutto in pausa** e **Togli completati**.

| Stato | Comandi |
| :--- | :--- |
| In corso o in attesa | **Pausa**, **Annulla** |
| In pausa | **Riprendi**, **Annulla** |
| Non riuscito | **Riprova**, **Togli** |
| Completato | **Mostra nel Finder** sul Mac, Condividi su iPhone e iPad |

## Pausa e ripresa

Un trasferimento messo in pausa o interrotto riprende dal punto in cui era arrivato:

- gli **scaricamenti** con tutti i protocolli;
- i **caricamenti** solo con FTP e SFTP; con WebDAV e S3 ricominciano da capo.

La coda vive finché l'app è aperta: chiudendo Portus, i trasferimenti non finiti si perdono.

## Se un file esiste già

Portus chiede cosa fare: **Sostituisci**, **Mantieni entrambi** (la copia diventa `nome 2.ext`, `nome 3.ext`…), **Salta** o **Annulla**. La scelta vale per tutti gli elementi con lo stesso nome; sostituendo una cartella, le due si uniscono. In **Impostazioni › Trasferimenti › Se un elemento esiste già** puoi fissare una risposta invece di **Chiedi ogni volta**.

## Limite di velocità

In **Impostazioni › Trasferimenti › Limite di velocità** scegli un tetto da 131 KB/s a 52,4 MB/s, condiviso da tutti i trasferimenti. Vale **solo per FTP e SFTP**: WebDAV e S3 non vengono rallentati.

## Verifica dei file

Con **Verifica i file trasferiti** attiva, alla fine Portus confronta la dimensione e, se il server sa calcolarlo, l'impronta SHA-256:

- **SFTP**: con `sha256sum` o `shasum` eseguiti sul server;
- **FTP**: con i comandi `HASH` o `XSHA256`, se il server li conosce;
- **WebDAV** e **S3**: solo la dimensione.

Lo stato dice **Completato, stessa dimensione** o **Completato e verificato (SHA-256)**. Un file arrivato diverso fa fallire il trasferimento, che con **Riprova** ricomincia da capo.

## In background su iPhone e iPad

Quando passi a un'altra app i trasferimenti continuano, e il sistema mostra l'avanzamento con il titolo **Trasferimenti di Portus**. Se il sistema li ferma, la coda va in pausa e la puoi riprendere tornando nell'app.

## Notifiche

Con **Notifica la fine dei trasferimenti** (attiva all'inizio) arriva una notifica quando la coda finisce, solo se Portus non è in primo piano: **Trasferimenti completati**, **Trasferimenti non riusciti** o **Trasferimenti finiti con errori**. Il permesso viene chiesto la prima volta che parte un trasferimento.
