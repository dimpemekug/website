---
title: "Blocco e server fidati"
description: "Sicurezza in Portus: impronte di certificati e chiavi SSH da confermare, server fidati, blocco dell'app e dei server con Face ID, cosa passa per iCloud."
project: "portus"
order: 8
section: "Privacy e sicurezza"
---

## Confermare l'identità di un server

La prima volta che ti colleghi a un server SFTP, o a un server FTPS, FTPES, WebDAV in HTTPS o S3, Portus mostra **Identità del server sconosciuta** con l'impronta della chiave SSH o del certificato, nel formato `SHA256:…` usato anche da OpenSSH. Confrontala con quella indicata dall'amministratore del server, poi scegli **Fidati** o **Annulla**.

Se l'impronta cambia in seguito, Portus mostra **Identità del server cambiata** con l'impronta di **Prima** e quella di **Ora**. Può essere una reinstallazione del server, ma anche qualcuno che si mette in mezzo: scegli **Fidati della nuova identità** solo se sai perché è cambiata.

I server FTP senza TLS e WebDAV in HTTP non hanno niente da confermare: i dati viaggiano in chiaro.

## Server fidati

Le impronte accettate stanno in **Impostazioni › Server fidati** su iPhone e iPad, nella scheda **Sicurezza** sul Mac. Ogni riga mostra `host:porta`, **Chiave SSH** o **Certificato TLS** e l'impronta. **Dimentica** toglie una voce (su iPhone e iPad scorrendo sulla riga), **Dimentica tutti…** le toglie tutte: al collegamento successivo Portus chiede di nuovo.

Le impronte restano su questo dispositivo e non passano per iCloud. L'[app File e il Finder](/progetti/portus/docs/app-file-e-finder) usano quelle accettate nell'app.

## Bloccare l'app

In **Impostazioni › Blocco** attiva **Richiedi Face ID** (o Touch ID, o il codice del dispositivo, a seconda di cosa c'è). Portus si blocca all'avvio e quando ci torni: su iPhone e iPad dopo essere passato in background, sul Mac dopo essere passato a un'altra app. **Blocca di nuovo** sceglie quando: **Subito**, **Dopo 1 minuto**, **Dopo 5 minuti** o **Dopo 15 minuti**.

Con il blocco attivo, su iPhone e iPad il contenuto è sfocato nel selettore delle app. Attivare o spegnere il blocco richiede l'autenticazione.

Se il dispositivo non ha nessun codice impostato, il blocco non può chiedere niente e lascia passare.

## Bloccare un solo server

Nel modulo di un server, sotto **Organizza**, attiva **Chiedi Face ID per aprirlo**. Aprendo quel server compare **«nome» è bloccato** con il pulsante per sbloccarlo. Un server sbloccato resta aperto finché l'app non si blocca di nuovo, anche se il blocco dell'app è spento.

### Cosa il blocco non copre

Il blocco vale nell'app. Non vale nell'**app File** e nel **Finder**, dove i server bloccati restano consultabili, né nelle azioni **Carica file**, **Scarica file** ed **Elenca cartella** di Comandi Rapidi.

## Password, chiavi e iCloud

- Password, chiavi private e chiavi d'accesso S3 stanno nel **Portachiavi** e si sincronizzano con il Portachiavi iCloud, se lo usi.
- Con **Sincronizza i server con iCloud** (attiva all'inizio, in **Impostazioni › iCloud**) l'elenco dei server passa tra i tuoi dispositivi: nome, indirizzo, protocollo, porta, nome utente e cartella iniziale, senza password.
- Restano su questo dispositivo l'ordine dell'elenco, l'ultima connessione, i server fidati, i trasferimenti e le impostazioni.
