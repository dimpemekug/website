---
title: "Introduzione a Tonalis"
description: "Cos'è Tonalis, il convertitore audio per Mac: le sue finestre, cosa serve per usarlo e come tratta i file, tutto sul Mac e senza connessioni a Internet."
project: "tonalis"
order: 1
section: "Iniziare"
---

Tonalis converte file audio sul Mac. Trascini file o cartelle nella finestra, scegli un preset e Tonalis scrive i file convertiti accanto agli originali o in una cartella a tua scelta. Per lavorare su un file solo c'è lo **Studio**, dove tagli, aggiungi le dissolvenze, controlli il volume e ascolti il risultato prima di esportarlo.

## Requisiti

- **macOS 26 Tahoe** o successivo.
- Un Mac con **chip Apple** (Apple silicon): Tonalis non funziona sui Mac con processore Intel.

L'interfaccia è in italiano e in inglese (vedi [Impostazioni e permessi](/progetti/tonalis/docs/impostazioni-e-permessi)).

## Le parti dell'app

- **La finestra principale**: l'area dove rilasciare i file, il menu **Converti in** con i preset, la destinazione e la coda delle conversioni. Vedi [Convertire i file](/progetti/tonalis/docs/convertire-i-file).
- **Lo Studio**: un file alla volta, con forma d'onda, taglio, dissolvenze, misure di loudness e picco e ascolto A/B tra originale e convertito. Vedi [Lo Studio](/progetti/tonalis/docs/studio).
- **La finestra Tag**: i tag di più file insieme, per esempio di un album intero, scritti senza ricodificare l'audio. Vedi [Tag e copertina](/progetti/tonalis/docs/tag-e-copertina).
- **Le Impostazioni** (<kbd>⌘</kbd> <kbd>,</kbd>): Generale, Conversione, Preset, Cartelle sorvegliate e Permessi.
- **L'icona nella barra dei menu**: stato delle conversioni e cartelle sorvegliate, anche con la finestra chiusa.

## Come tratta i file

- **I file esistenti non vengono mai sovrascritti**: se un file con lo stesso nome c'è già, Tonalis aggiunge un numero («Nome 2.mp3», «Nome 3.mp3»…).
- **Gli originali restano come sono**: una conversione crea sempre un file nuovo. Le uniche eccezioni sono quelle che chiedi tu: salvare i tag in un file (che riscrive i tag senza toccare l'audio) e le [cartelle sorvegliate](/progetti/tonalis/docs/cartelle-sorvegliate) impostate per spostare gli originali o metterli nel Cestino.
- **Tutto sul Mac**: lettura, analisi e conversione avvengono in locale. Tonalis non si collega a Internet e non cerca i tag in rete.
- **Sandbox**: Tonalis può aprire solo i file e le cartelle che scegli tu. Per scrivere in una cartella (accanto all'originale, in una destinazione fissa, in una cartella sorvegliata) chiede il permesso una volta e lo ricorda; l'elenco è in Impostazioni › Permessi.

## MP3 e LAME

I file MP3 vengono creati con l'encoder **LAME** 4.0, incluso nell'app con la licenza GNU LGPL; tutti gli altri formati passano da Core Audio, il motore audio di macOS. La licenza si legge in Aiuto › Licenza di LAME. Le modifiche al sorgente di LAME sono nella [pagina del progetto](/progetti/tonalis).
