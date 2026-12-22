---
title: "Pacchetti Homebrew"
description: "Gestire Homebrew da Recens: formule installate, dipendenze non usate, spazio occupato, servizi, tap e controllo dell'installazione con brew doctor."
project: "recens"
order: 7
section: "Homebrew"
---

**Strumenti › Homebrew** ha due schede: **Pacchetti** e **Stato**. Recens esegue gli stessi comandi `brew` che scriveresti nel Terminale.

## Pacchetti

Qui ci sono le **formule**, cioè gli strumenti da riga di comando e le librerie. Le app installate con Homebrew (i *cask*) stanno invece in **App installate**.

Il filtro separa quelli **installati da te** dalle **dipendenze**, arrivate insieme ad altri pacchetti; **Solo con aggiornamenti** mostra quelli da aggiornare. Nei dettagli di un pacchetto vedi da cosa dipende e chi lo usa, e puoi:

- **aggiornarlo**;
- **bloccarlo**, perché Homebrew tenga la versione attuale, e sbloccarlo;
- **disinstallarlo**, se nessun altro pacchetto ne ha bisogno.

**Togli non usati** elimina con `brew autoremove` le dipendenze che non servono più a nulla.

## Stato

- **Aggiorna Homebrew** esegue `brew update`: aggiorna Homebrew e i suoi elenchi, non le app.
- **Spazio su disco** divide le formule, la cache dei download, le versioni vecchie e le dipendenze non usate, con il pulsante per liberare ciò che non serve. Le versioni in uso restano.
- **Controllo** esegue `brew doctor` e spiega gli avvisi. Se tutto funziona, molti si possono ignorare: lo dice Homebrew stesso.
- **Servizi** avvia, ferma e riavvia i programmi che restano in funzione, come un database.
- **Tap** elenca le origini aggiuntive di formule e cask, che puoi togliere. Homebrew si rifiuta se qualcosa di installato viene da lì.
