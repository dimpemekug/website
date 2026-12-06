---
title: "Impostazioni e permessi"
description: "Tutte le impostazioni di Tonalis, scheda per scheda: tema, lingua, avvio, finestra, destinazione, conversioni in parallelo, notifiche e cartelle autorizzate."
project: "tonalis"
order: 8
section: "Riferimento"
---

Le Impostazioni si aprono con **Tonalis › Impostazioni…** (<kbd>⌘</kbd> <kbd>,</kbd>) o dal menu della barra dei menu. Hanno cinque schede.

## Generale

| Impostazione | Valori | Predefinito |
| :--- | :--- | :--- |
| **Tema** | Sistema, Chiaro, Scuro | Sistema |
| **Lingua** | Sistema, Italiano, English | Sistema |
| **Mostra Tonalis nella barra dei menu** | acceso, spento | acceso |
| **Apri Tonalis all'accesso** | acceso, spento | spento |

- **Tema** cambia subito tutte le finestre; «Sistema» segue l'aspetto scelto in Impostazioni di Sistema.
- **Lingua** vale dal prossimo avvio: Tonalis propone **Riavvia ora** o **Più tardi**. «Sistema» usa la lingua del Mac.
- Con l'icona nella barra dei menu, o con una cartella sorvegliata, Tonalis resta aperta anche quando chiudi la finestra. Vedi [Finder, barra dei menu e Dock](/progetti/tonalis/docs/finder-barra-dei-menu-e-dock).

## Conversione

| Impostazione | Valori | Predefinito |
| :--- | :--- | :--- |
| **Nella finestra** | Preset, Formato e qualità | Preset |
| **Avvio della conversione** | Automatico, Manuale | Automatico |
| **Salva i file convertiti** | Accanto all'originale, In una cartella | Accanto all'originale |
| **Ricrea le sottocartelle trascinate** | acceso, spento | acceso |
| **Conversioni in parallelo** | da 1 a 8 | i core ad alte prestazioni del Mac meno uno, tra 2 e 8 |
| **Avvisa quando la conversione è finita** | acceso, spento | acceso |

- **Nella finestra**: con **Preset** la finestra mostra il menu dei preset, con **Formato e qualità** i pulsanti dei formati e i menu di qualità, frequenza e canali.
- **Avvio della conversione**: con **Manuale** i file rilasciati aspettano il pulsante **Converti**. Il servizio del Finder e le cartelle sorvegliate convertono sempre subito.
- **In una cartella** chiede subito la cartella, che poi si cambia con **Scegli…**. **Ricrea le sottocartelle trascinate** compare solo con questa scelta.
- **Conversioni in parallelo**: più conversioni insieme finiscono prima, ma usano più processore.

Il funzionamento di queste scelte è spiegato in [Convertire i file](/progetti/tonalis/docs/convertire-i-file).

## Preset

L'elenco dei preset e l'editor: vedi [Preset](/progetti/tonalis/docs/preset).

## Cartelle sorvegliate

Le cartelle che si convertono da sole: vedi [Cartelle sorvegliate](/progetti/tonalis/docs/cartelle-sorvegliate).

## Permessi

Tonalis lavora nella sandbox di macOS: può leggere i file che trascini o scegli, ma per scrivere in una cartella ha bisogno del tuo permesso. Lo chiede con un pannello di sistema la prima volta che salva in una cartella nuova (accanto all'originale, in una destinazione fissa, in una cartella sorvegliata) e lo ricorda anche dopo un riavvio.

La scheda **Permessi** elenca le **Cartelle autorizzate**. Tonalis può salvare in queste cartelle e nelle loro sottocartelle senza chiedere di nuovo. Per ogni cartella:

- il pulsante con la lente la mostra nel Finder;
- **Togli** toglie il permesso: Tonalis lo chiederà di nuovo la prossima volta che deve salvarci;
- se la cartella è già compresa in un'altra dell'elenco, una nota lo dice («Già compresa in «Musica»: puoi toglierla»).

Con **Aggiungi cartella…** puoi dare il permesso in anticipo, per esempio alla cartella Musica, così Tonalis non chiede più nulla per i file che stanno lì dentro.
