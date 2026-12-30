---
title: "Impostazioni e permessi"
description: "Tutte le impostazioni di Recens, scheda per scheda, con i valori iniziali, e i permessi di macOS: accesso al disco, automazione e aiuto con privilegi."
project: "recens"
order: 11
section: "Riferimento"
---

Le impostazioni si aprono con <kbd>⌘</kbd> <kbd>,</kbd> o da **Impostazioni** in fondo alla barra laterale.

## Generali

- **Lingua dell'app**: Sistema, Italiano o English. Cambiandola, Recens si riapre.
- **Apri al login**: Recens parte con il Mac, senza aprire la finestra, e controlla in sottofondo.
- **Ripristina impostazioni predefinite…**: non tocca la lingua, le cartelle aggiunte, la durata delle versioni precedenti e le scelte fatte app per app.

## Aspetto

- **Finestre e barre**: Sistema, Chiaro o Scuro.
- **Mostra Recens nel Dock** e **nella barra dei menu**: accese entrambe; almeno una resta sempre attiva.
- **Mostra il numero di aggiornamenti sull'icona del Dock**: accesa.
- **Mostra il Monitor nella barra dei menu**: spenta.

## Aggiornamenti

| Opzione | All'inizio |
|---|---|
| Controlla gli aggiornamenti: a mano, ogni ora, ogni 3, 6 o 12 ore, una volta al giorno | Ogni 6 ore |
| Avvisami dei nuovi aggiornamenti | Accesa |
| Installa da solo gli aggiornamenti di Homebrew | Spenta |
| Includi i cask che si aggiornano da soli | Accesa |
| Fonti: Homebrew, App Store, aggiornamenti delle app, catalogo di Homebrew | Accese |
| Versioni beta | Spenta |
| Esegui «brew update» prima del controllo | Accesa |
| Mostra le formule (strumenti da riga di comando) | Accesa |
| Aggiorna con «mas» invece di aprire l'App Store | Spenta |

Se manca `mas` e c'è Homebrew, qui trovi anche **Installa «mas»**; se manca Homebrew, **Installa Homebrew…**.

Con **A mano** Recens controlla solo quando si apre o quando lo chiedi.

## App

Le cartelle in cui cercare le app, le **app escluse** dai controlli e le **versioni ignorate**.

## Catalogo

Icone dai siti delle app (accese), descrizioni complete (accese) e traduzione automatica delle descrizioni (spenta).

## Pulizia

- **Mostra gli strumenti di sviluppo**: spenta.
- L'elenco degli elementi protetti.
- **Cerca nell'App Store i residui sconosciuti**: accesa.
- **Conserva la versione precedente**: per 14 giorni; si può scegliere Mai, 3, 7, 14 o 30.

## Avanzate

L'**aiuto con privilegi**, la cancellazione della cronologia e la ricerca di nuove versioni di Recens, che avviene una volta al giorno. Recens si riavvia nella versione nuova solo dopo aver finito i lavori in corso.

## I permessi di macOS

Nessuno è obbligatorio.

- **Notifiche**: per sapere quando ci sono aggiornamenti.
- **Accesso completo al disco**: per leggere le cartelle protette in Residui e Pulizia.
- **Automazione**: il Finder, per spostare nel Cestino elementi dell'amministratore, e System Events, per gli elementi login.
- **Aiuto con privilegi**: un piccolo servizio che aggiorna le app che appartengono all'amministratore senza chiedere ogni volta la password. Si attiva in **Avanzate** con **Attiva…** e si approva in Impostazioni di Sistema. Sostituisce un'app solo con una versione firmata dallo stesso sviluppatore e accetta richieste solo da Recens.
