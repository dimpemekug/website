---
title: "Organizzare e importare i server"
description: "L'elenco dei server di Portus: gruppi, colori, ordine, cartelle preferite e recenti, importazione da ~/.ssh/config e FileZilla, indirizzi sftp:// e ftp://."
project: "portus"
order: 7
section: "Server"
---

## L'elenco dei server

In cima, in **Recenti**, c'è l'ultima cartella aperta di ogni server, dalla più recente: schede da scorrere sull'iPhone (fino a 6), righe nella barra laterale di iPad e Mac (fino a 3). Un tocco apre il server in quella cartella.

Ogni riga di server mostra l'icona nel colore del server (o del protocollo), il nome, l'indirizzo e, sotto, il protocollo con un lucchetto se la connessione è cifrata e l'ultima connessione. Un punto verde con **Connesso** indica i server collegati, con il pulsante **Disconnetti** accanto; un lucchetto i server bloccati.

- **Gruppi**: i server senza gruppo stanno in cima (sotto **Server**, quando ci sono i Recenti), poi un gruppo per sezione, in ordine alfabetico. Il gruppo si sceglie nel modulo del server, sotto **Organizza**.
- **Ordina server**, nel menu **Altro** (i tre puntini): **Manuale** (iniziale), **Nome** o **Usati di recente**. Con **Manuale** si trascinano i server, dentro la loro sezione.
- **Menu di un server**: **Modifica…**, **Duplica** (crea «nome copia» con le stesse credenziali), **Disconnetti** ed **Elimina…**. Su iPhone e iPad si scorre anche sulla riga per **Elimina** e **Modifica**.

Eliminare un server toglie anche la password salvata, le cartelle preferite e recenti e le sincronizzazioni salvate. I file sul server restano dove sono.

## Cartelle preferite e recenti

Le **cartelle preferite** compaiono sotto il loro server nell'elenco: un tocco apre il server direttamente lì. Si aggiungono dal pulsante a segnalibro mentre sei nella cartella (vedi [Sfogliare e gestire i file](/progetti/portus/docs/sfogliare-e-gestire-i-file)).

Lo stesso menu tiene le ultime 8 **cartelle recenti** del server. Con **Riapri l'ultima cartella** attiva, un server si riapre dove l'avevi lasciato. Preferite, recenti e ultima cartella restano su questo dispositivo: non passano per iCloud. Se rinomini o sposti una cartella da Portus, i percorsi si aggiornano.

## Importare i server

**Altro › Importa server…** legge un file di testo fino a 4 MB e riconosce da solo il formato. L'elenco mostra i server trovati con una casella ciascuno; quelli già presenti in Portus sono segnati **Già in Portus** e partono non selezionati. **Importa** li aggiunge.

### Da ~/.ssh/config

- Ogni `Host` senza caratteri jolly diventa un server **SFTP** con quel nome.
- Si leggono `HostName`, `Port`, `User`, `IdentityFile` e `ProxyJump`. I blocchi `Host *` danno i valori predefiniti, come in OpenSSH; `Match` e `Include` sono ignorati.
- Con `IdentityFile` il metodo diventa **Chiave privata**, ma la chiave va scelta dopo l'importazione nel modulo del server.
- `ProxyJump` diventa il jump server se è un altro `Host` dello stesso file; vale il primo passaggio.
- Le password non ci sono, quindi non si importano.

### Da FileZilla

Scegli il file `sitemanager.xml` di FileZilla.

- Si importano i server **FTP**, **FTPS**, **FTPES** e **SFTP**, con nome, host, porta, utente e cartella remota. Gli altri protocolli sono saltati.
- Le cartelle del gestore siti di FileZilla diventano **gruppi**.
- Le **password** si importano nel Portachiavi, tranne quelle protette da una password principale di FileZilla, da scrivere dopo.
- I server con file della chiave diventano **Chiave privata**: la chiave si sceglie dopo.

## Aprire un indirizzo

Portus apre gli indirizzi `sftp://`, `ftp://`, `ftps://` (TLS implicito) e `ftpes://`, per esempio da un link in un'altra app. Se corrisponde a un server salvato (stesso protocollo, host, porta e utente), lo apre in quella cartella; altrimenti apre il modulo **Nuovo server** già compilato.
