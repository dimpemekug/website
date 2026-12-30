---
title: "Pannello rapido, Condividi, widget e Siri"
description: "Usare CodeVault dalle altre app: pannello rapido nella barra dei menu del Mac, menu Condividi, widget, Spotlight, Comandi Rapidi e Siri."
project: "codevault"
order: 7
section: "Funzionalità"
---

## Pannello rapido (solo Mac)

Il pannello rapido cerca uno snippet e lo copia senza portare CodeVault in primo piano. Si apre con l'icona `{ }` nella barra dei menu o con <kbd>⌃</kbd> <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd> da qualsiasi app, finché CodeVault è in esecuzione.

| Tasti | Azione |
| :--- | :--- |
| <kbd>↑</kbd> <kbd>↓</kbd> | Sceglie uno snippet |
| <kbd>Invio</kbd> | Copia lo snippet |
| <kbd>⌘</kbd> <kbd>Invio</kbd> | Apre lo snippet in CodeVault |
| <kbd>Esc</kbd> | Chiude il pannello |

La ricerca accetta gli stessi filtri dell'app, come `lang:swift`. Se lo snippet ha dei segnaposto, il pannello chiede i valori prima di copiare.

In **Impostazioni › Aspetto** puoi spegnere **Pannello rapido nella barra dei menu** o cambiare la scorciatoia: <kbd>⌃</kbd> <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>, <kbd>⌃</kbd> <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>C</kbd>, <kbd>⌃</kbd> <kbd>⌥</kbd> <kbd>Spazio</kbd>, <kbd>⌥</kbd> <kbd>Spazio</kbd> o nessuna. Se un'altra app usa già quella scelta, le impostazioni lo segnalano.

---

## Condividi

In Safari o in un'altra app seleziona un testo e scegli **Condividi › CodeVault**. Nel riquadro controlli il titolo, scegli se salvarlo come **Snippet** o **Nota** e, per uno snippet, il linguaggio, che l'app prova a riconoscere. Da una pagina web senza testo selezionato resta il link, come nota.

L'elemento compare in CodeVault alla prossima apertura dell'app.

---

## Widget e Spotlight

- **Widget**: **Fissati** mostra gli snippet e le note che hai fissato, **Recenti** quelli modificati per ultimi. Ci sono in tre dimensioni su iPhone, iPad e Mac, e nel formato rettangolare per la schermata di blocco.
- **Spotlight**: la ricerca di sistema trova snippet e note da titolo, descrizione e tag.

---

## Comandi Rapidi e Siri

| Azione | Cosa fa | Frase per Siri |
| :--- | :--- | :--- |
| Cerca | Apre CodeVault con i risultati di una ricerca | «Cerca in CodeVault» |
| Copia snippet | Copia il codice di uno snippet; su iPhone e iPad apre CodeVault | «Copia uno snippet da CodeVault» |
| Nuova nota | Salva un testo come nota Markdown | «Nuova nota in CodeVault» |

Nell'app Comandi Rapidi c'è anche l'azione che apre uno snippet. La copia dai Comandi Rapidi non chiede i valori dei segnaposto: il codice arriva così com'è.

---

## Cosa esce dall'app

A Spotlight e ai widget arrivano titoli, descrizioni, tag e linguaggi, mai il codice. Con il [blocco biometrico](/progetti/codevault/docs/sicurezza-e-biometria) attivo snippet e note non compaiono in Spotlight, nei widget e in Comandi Rapidi; creare una nota resta possibile.
