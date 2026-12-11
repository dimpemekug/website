---
title: "Limiti da conoscere"
description: "Cosa Portus non fa o fa con dei limiti: S3 oltre 5 GB e in HTTP, chiavi SSH supportate, FTP passivo, coda non salvata, dimensioni massime e protocolli assenti."
project: "portus"
order: 13
section: "Riferimento"
---

## Protocolli

- Portus parla **FTP**, **FTPES**, **FTPS**, **SFTP**, **WebDAV** (HTTP e HTTPS) e **S3**. Non ci sono SMB né servizi come Google Drive o Dropbox.
- **FTP** usa solo la modalità passiva (EPSV, poi PASV), che va bene per quasi tutti i server dietro un router.
- **SFTP** legge chiavi **Ed25519** e **RSA** in formato OpenSSH, non ECDSA, e non usa l'agente SSH. Il jump server è uno solo. Permessi e verifica SHA-256 hanno bisogno che il server accetti i comandi.
- **S3**:
  - sempre in HTTPS e con indirizzi path-style: un MinIO in rete locale senza TLS non si raggiunge;
  - i file oltre **5 GB** non si possono ancora caricare;
  - i file stanno dentro un bucket, non alla radice; i bucket non si rinominano;
  - rinominare o spostare una cartella copia ed elimina ogni file, quindi con molti file è lento.
- **WebDAV** e **S3** non hanno permessi, non riprendono i caricamenti interrotti, non seguono il limite di velocità e si verificano solo dalla dimensione.

## Trasferimenti

- La coda non viene salvata: chiudendo l'app, i trasferimenti non finiti si perdono.
- La cartella degli scaricamenti non si può cambiare.
- Sul Mac si trascinano fuori dalla finestra solo i file, non le cartelle.

## Dimensioni massime

| Cosa | Limite |
| :--- | :--- |
| Anteprima e Condividi | 200 MB |
| Modifica testo e Modifica con | 2 MB |
| Miniature | Immagini fino a 12 MB |
| File della chiave privata | 64 KB |
| File da importare | 4 MB |
| Ricerca nelle sottocartelle | 20 livelli, 1.000 risultati, 5.000 cartelle |
| Cartelle recenti | 8 per server |

## Blocco

Il blocco dell'app e dei singoli server non vale nell'app File, nel Finder e nelle azioni di Comandi Rapidi che caricano, scaricano ed elencano (vedi [Blocco e server fidati](/progetti/portus/docs/blocco-e-server-fidati)).
