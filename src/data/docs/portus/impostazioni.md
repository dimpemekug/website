---
title: "Impostazioni"
description: "Tutte le impostazioni di Portus con i valori iniziali: lingua e tema, navigazione, trasferimenti, iCloud, blocco, server fidati e ripristino."
project: "portus"
order: 11
section: "Riferimento"
---

Sul Mac le impostazioni sono in **Portus › Impostazioni…** (<kbd>⌘</kbd> <kbd>,</kbd>), divise nelle schede **Generali**, **Navigazione**, **Trasferimenti**, **iCloud**, **Blocco** e **Sicurezza**. Su iPhone e iPad si aprono con l'ingranaggio in alto a sinistra, con le pagine **Aspetto**, **Navigazione**, **Trasferimenti**, **iCloud**, **Blocco**, **Server fidati** e **Lingua**.

## Generali e aspetto

| Impostazione | All'inizio | Valori |
| :--- | :--- | :--- |
| **Lingua dell'app** (solo Mac) | Come il sistema | Come il sistema, English, Italiano; serve riavviare Portus |
| **Tema** | Automatico | Automatico, Chiaro, Scuro |

Su iPhone e iPad la lingua segue quella del dispositivo; **Lingua** apre l'app Impostazioni per sceglierne un'altra solo per Portus.

## Navigazione

| Impostazione | All'inizio | Note |
| :--- | :--- | :--- |
| **Mostra file nascosti e di sistema** | Spenta | I file che cominciano con un punto, come `.htaccess`, e quelli di sistema di Windows, dei NAS e di Office, come `Thumbs.db` e `@eaDir` |
| **Mostra miniature** | Accesa | Immagini fino a 12 MB, scaricate in background |
| **Riapri l'ultima cartella** | Accesa | Un server si riapre dove l'avevi lasciato |
| **Ordina per** | Nome | Nome, Data di modifica, Dimensione, Tipo |
| **Ordine** | Crescente | Crescente, Decrescente |

L'ordine vale per i server che apri; ogni server aperto lo può cambiare da **Opzioni vista**. Le cartelle stanno sempre in cima.

## Trasferimenti

| Impostazione | All'inizio | Valori |
| :--- | :--- | :--- |
| **Trasferimenti simultanei** | 3 | Da 1 a 8 |
| **Se un elemento esiste già** | Chiedi ogni volta | Chiedi ogni volta, Sostituisci, Mantieni entrambi, Salta |
| **Limite di velocità** | Nessun limite | Da 131 KB/s a 52,4 MB/s; solo FTP e SFTP |
| **Verifica i file trasferiti** | Spenta | Dimensione e, se il server lo permette, SHA-256 |
| **Notifica la fine dei trasferimenti** | Accesa | Solo quando Portus non è in primo piano |
| **Mostra i trasferimenti quando ne parte uno** | Accesa sul Mac, spenta su iPhone e iPad | |
| **Togli i trasferimenti completati** | Spenta | Quelli non riusciti e in pausa restano |

**Cartella degli scaricamenti** mostra dove finiscono i file: la cartella Download sul Mac (con **Mostra nel Finder**), **Sul mio iPhone › Portus › Downloads** nell'app File su iPhone e iPad. Non si può cambiare.

## iCloud

**Sincronizza i server con iCloud** è accesa all'inizio. La pagina spiega **Cosa si sincronizza**: i server (nome, indirizzo, protocollo, porta, nome utente e cartella iniziale), **Password e chiavi** con il Portachiavi iCloud, e cosa **Resta su questo dispositivo** (ordine dell'elenco, ultima connessione, server fidati, trasferimenti e impostazioni). Se iCloud non è attivo sul dispositivo, la pagina lo dice.

## Blocco

- **Richiedi Face ID** (o Touch ID, o il codice): spento all'inizio. Cambiarlo chiede l'autenticazione.
- **Blocca di nuovo**: **Subito**, **Dopo 1 minuto**, **Dopo 5 minuti** o **Dopo 15 minuti**.

I dettagli sono in [Blocco e server fidati](/progetti/portus/docs/blocco-e-server-fidati).

## Server fidati

L'elenco delle impronte accettate, con **Dimentica** e **Dimentica tutti…** (scheda **Sicurezza** sul Mac).

## Ripristinare le impostazioni

**Ripristina impostazioni predefinite…** (in **Generali** sul Mac, in fondo alla pagina su iPhone e iPad) riporta ai valori iniziali tutte le impostazioni qui sopra, compreso l'ordine dell'elenco dei server. Non tocca il blocco dell'app e il suo tempo di grazia, la sincronizzazione con iCloud, le impostazioni del Finder e dell'app File, la lingua, i server, le password e i server fidati.
