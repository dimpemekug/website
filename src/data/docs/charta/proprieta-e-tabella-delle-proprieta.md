---
title: "Proprietà e tabella delle proprietà"
description: "Il front matter di una nota in campi da compilare nella barra laterale di Charta, e la tabella con le proprietà di tutte le note della cartella."
project: "charta"
order: 9
section: "Cartelle"
---

Le proprietà sono le voci del front matter, il blocco YAML in cima alla nota tra due righe `---` (vedi [Markdown supportato](/progetti/charta/docs/markdown-supportato)). Da Charta 1.3 si possono leggere e cambiare in campi, senza toccare lo YAML, e confrontare tra tutte le note di una cartella.

## La scheda Proprietà

**Vista › Mostra proprietà** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>I</kbd>) apre la barra laterale sulla scheda **Proprietà**, accanto a **Struttura** e **Collegamenti**. Su iPad la scheda è nella stessa barra laterale; su iPhone **Proprietà** è nel menu **Altro** (…) e si apre in un foglio. Il comando è anche nel riquadro dei comandi.

Ogni voce del front matter ha una riga con il nome e un campo adatto al valore:

| Tipo | Quando | Campo |
|---|---|---|
| Testo | il caso normale | campo di testo |
| Elenco | più valori (`[a, b]` o righe `- a`), o la chiave `aliases` | valori separati da virgole |
| Tag | le chiavi `tags`, `tag` e `keywords` | valori separati da virgole |
| Numero | un numero | campo di testo |
| Data | una data `aaaa-mm-gg`, anche con l'ora; vuota, le chiavi `date`, `data`, `created`, `updated`, `due` e `scadenza` | calendario |
| Casella | `true`, `false`, `yes` o `no` | casella da spuntare (su iPhone e iPad un interruttore) |

```markdown
---
title: Rapporto d'inverno
status: bozza
due: 2026-12-20
pagine: 4
rivisto: false
tags: [rapporto, inverno]
---
```

- Cambiare un campo riscrive solo le righe di quella voce: un elenco scritto a righe resta a righe, uno tra `[…]` resta così. La modifica si annulla come le altre.
- **Aggiungi proprietà** chiede il nome (**Nuova proprietà**) e aggiunge la voce in fondo al front matter, o crea il front matter se la nota non lo ha.
- Il menu contestuale di una voce ha **Rinomina…** ed **Elimina**; su iPhone e iPad si elimina anche scorrendo la riga.

## Tabella delle proprietà

Nelle cartelle, **Archivio › Tabella delle proprietà…** (sul Mac anche nel menu **+** della barra laterale; su iPhone e iPad nel menu **Altro** della barra laterale; e nel riquadro dei comandi) mostra le proprietà di tutte le note della cartella: sul Mac in una tabella, una riga per nota e una colonna per proprietà; su iPhone e iPad in un elenco, con le proprietà sotto il nome di ogni nota.

- Le colonne (le proprietà mostrate) sono le più usate, al più otto. Con più di cinque note, una proprietà ha la sua colonna se compare in almeno due.
- **Cerca nei valori** filtra le note che hanno il testo cercato nel nome o in un valore.
- **Solo con** mostra solo le note che hanno una certa proprietà (**Tutte le note** le mostra tutte).
- **Ordina** sceglie la proprietà con cui ordinare (**Ordina per**, **Nome** all'inizio) e **Crescente**. Numeri e date si ordinano per valore; le note senza quel valore vanno in fondo.
- Un clic (o un tocco) sul nome di una nota la apre. Sul Mac, sotto la tabella, c'è il numero delle note mostrate.

Charta legge il front matter dall'inizio di ogni file (i primi 16 KB), senza aprire le note.
