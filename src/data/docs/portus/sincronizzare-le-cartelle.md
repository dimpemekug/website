---
title: "Sincronizzare le cartelle"
description: "Rendere una cartella del dispositivo uguale a una del server con Portus, o il contrario: verso, eliminazioni, anteprima e sincronizzazioni salvate."
project: "portus"
order: 6
section: "Trasferimenti"
---

Una sincronizzazione rende una parte uguale all'altra: copia i file nuovi e cambiati, in un solo verso, senza unire niente. Serve per esempio a pubblicare un sito dalla cartella del Mac o a tenere una copia locale di una cartella del server.

## Creare una sincronizzazione

Apri la cartella del server, poi **+ › Sincronizza cartelle… › Nuova sincronizzazione…**.

- **Cartella del server**: quella aperta.
- **Cartella su questo dispositivo**: scegli con **Scegli…**.
- **Verso**: **Questo dispositivo → Server** (iniziale) o **Server → Questo dispositivo**.
- **Includi i file nascosti**: spenta all'inizio.
- **Elimina ciò che manca nell'origine**: spenta all'inizio. Accesa, toglie dalla destinazione ciò che nell'origine non c'è più; un avviso arancione ricorda cosa verrà eliminato.

## Cosa conta come cambiato

Un file viene copiato se la dimensione è diversa o se nell'origine è più recente di oltre 2 secondi. Un file più recente nella destinazione, con la stessa dimensione, resta com'è. `.DS_Store`, `.localized`, `Thumbs.db` e `desktop.ini` sono sempre ignorati, e così i collegamenti simbolici sul server.

## L'anteprima

Prima di cambiare qualcosa Portus mostra il conto: **File nuovi**, **File cambiati**, **Cartelle nuove**, **Da eliminare** e **Già uguali**, con la quantità di dati da trasferire. Sotto ci sono gli elenchi **Da eliminare**, **Da trasferire** e **Saltati** (nomi che da una parte sono una cartella e dall'altra un file). Se non c'è niente da fare vedi **Già sincronizzate**.

**Avvia** mette i file nella coda dei [trasferimenti](/progetti/portus/docs/trasferimenti).

- I file eliminati sul dispositivo vanno nel Cestino, quando si può.
- Gli elementi eliminati sul server **non si possono recuperare**.
- Scaricando dal server, i file cambiati sostituiscono quelli locali senza chiedere.

## Sincronizzazioni salvate

Ogni sincronizzazione resta in **Sincronizzazioni salvate** del suo server, con le due cartelle, il verso, l'indicazione **elimina gli extra** e la data dell'ultima volta. **Sincronizza** la rifà con un tocco, sempre passando dall'anteprima. Si eliminano scorrendo sulla riga, e spariscono insieme al server.

Le sincronizzazioni salvate restano su questo dispositivo. Se la cartella locale è stata spostata o cancellata, elimina la sincronizzazione e creala di nuovo.
