---
title: "Aggiungere un server"
description: "Come aggiungere un server FTP, FTPS, SFTP, WebDAV o S3 in Portus: protocollo, porta, password o chiave privata, jump server e prova della connessione."
project: "portus"
order: 2
section: "Iniziare"
---

Tocca **+** (**Aggiungi server**) nell'elenco dei server; sul Mac c'è anche **Archivio › Nuovo server…** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>N</kbd>). Si apre il modulo **Nuovo server**. In alto un'anteprima mostra icona, nome, protocollo e indirizzo mentre scrivi.

## Server

| Campo | Cosa scrivere |
| :--- | :--- |
| **Protocollo** | **FTP**, **SFTP**, **WebDAV** o **S3**. Un server nuovo parte da SFTP. |
| **Sicurezza** | Solo FTP e WebDAV. FTP: **Nessuna**, **TLS esplicito (FTPES)** o **TLS implicito (FTPS)**. WebDAV: **Nessuna (HTTP)** o **HTTPS**, che è la scelta iniziale. |
| **Host** | L'indirizzo del server, come `example.com`. |
| **Porta** | Vuota usa la porta predefinita del protocollo; altrimenti un numero da 1 a 65535. |
| **Cartella** | La cartella da cui partire; vuota è `/`. |
| **Nome** | Facoltativo: senza nome il server compare come `utente@host`. |

Porte predefinite: FTP e FTPES 21, FTPS 990, SFTP 22, WebDAV 80 in HTTP e 443 in HTTPS, S3 443.

Con FTP senza TLS e con WebDAV in HTTP, Portus avvisa che **la password viaggia in chiaro**: se il server li supporta, scegli TLS o HTTPS.

### Incollare un indirizzo

In **Host** puoi incollare un indirizzo completo, come `sftp://utente@example.com/cartella`: Portus riempie protocollo, porta, nome utente e cartella. Valgono `ftp://`, `ftpes://`, `ftps://` (TLS implicito), `sftp://` o `ssh://`, `dav://` o `http://` per WebDAV in HTTP, `davs://` o `https://` per WebDAV in HTTPS. Una password scritta nell'indirizzo finisce nel campo **Password**; un indirizzo FTP senza utente diventa accesso **Anonimo**. Per S3 non c'è un formato di indirizzo.

## Accesso

- **Metodo**: **Password** (tutti i protocolli), **Chiave privata** (solo SFTP) o **Anonimo** (solo FTP).
- **Nome utente** e **Password**. Per S3 i campi si chiamano **ID chiave d'accesso** e **Chiave d'accesso segreta**.

### Chiave privata (SFTP)

Incolla la chiave nel riquadro **Chiave privata (OpenSSH)**, usa **Importa file della chiave…** o trascina il file nel riquadro. Sul Mac la finestra di scelta si apre nella cartella `~/.ssh`.

- Portus legge le chiavi **Ed25519** e **RSA** in formato OpenSSH. Le chiavi ECDSA non sono supportate.
- Se la chiave è cifrata, scrivi la **Passphrase**.
- Il file deve essere di testo e più piccolo di 64 KB.

Portus non usa l'agente SSH e non cerca da solo le chiavi in `~/.ssh`: la chiave si sceglie per ogni server.

## Jump server (SFTP)

Per un server che non è raggiungibile da Internet, in **Collegati tramite** scegli un altro server SFTP già salvato: Portus si collega prima a quello e poi al server finale, come `ProxyJump` in `~/.ssh/config`.

- Il jump server usa le credenziali salvate per lui.
- Il passaggio è uno solo: un server che usa a sua volta un jump server non compare nell'elenco.

## Organizza

- **Gruppo**: scrivi un nome o scegline uno esistente. I server dello stesso gruppo stanno insieme nell'elenco.
- **Colore**: uno dei 12 colori, oppure quello del protocollo (FTP blu, SFTP verde, WebDAV viola, S3 arancione).
- **Chiedi Face ID per aprirlo** (o Touch ID, o il codice): blocca solo questo server. Per togliere il blocco serve di nuovo l'autenticazione.

## Server S3

- **Host** è l'indirizzo del servizio, come `s3.eu-central-1.amazonaws.com`.
- **Regione**: vuota, Portus la ricava dall'indirizzo per AWS, Cloudflare R2 (`auto`), DigitalOcean Spaces e Backblaze B2; negli altri casi usa `us-east-1`, che va bene per MinIO e per la maggior parte dei servizi compatibili.
- **Cartella**: la prima cartella è il bucket. Scrivi `/bucket` per aprirlo subito; vuota mostra l'elenco dei bucket.
- Il collegamento è sempre in HTTPS, con indirizzi path-style (`https://host/bucket/file`).

## Prova connessione

**Prova connessione** si collega con i dati scritti, senza bisogno di salvare, apre la cartella iniziale e si scollega. Se va bene l'anteprima in alto mostra **Connesso**, altrimenti l'errore in rosso. La prima volta Portus chiede di confermare l'impronta del server (vedi [Blocco e server fidati](/progetti/portus/docs/blocco-e-server-fidati)).

**Salva** resta disattivato finché c'è un errore, per esempio un host vuoto, una porta fuori intervallo o un nome utente mancante.

## Se non si collega

Portus traduce gli errori più comuni:

- **Server non trovato**: controlla l'indirizzo in **Host**.
- **Il server ha rifiutato la connessione**: controlla porta e protocollo.
- **Il server non ha risposto in tempo**: controlla l'indirizzo e la rete.
- **Il server ha rifiutato nome utente o password**.

Nella schermata **Impossibile collegarsi** ci sono **Modifica server…** e **Riprova**.
