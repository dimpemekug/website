---
title: "Elaborazione in serie (Mac)"
description: "Come applicare con Nabu per Mac le stesse azioni a tanti PDF insieme: testo riconosciuto, intestazione, filigrana, riduzione, PDF/A e password, con i preset."
project: "nabu"
order: 15
section: "Salvare"
---

**Archivio › Elabora in serie…** apre una finestra che applica le stesse azioni a tanti PDF in una volta. Funziona anche senza documenti aperti. Gli originali non cambiano: Nabu scrive un file nuovo per ognuno.

## I file

Trascina nella finestra PDF o cartelle (**Trascina qui PDF o cartelle**): di una cartella si aggiungono tutti i PDF, anche quelli delle sottocartelle. In alternativa usa **Aggiungi file…**. **Togli** toglie dall'elenco i file scelti.

## Le azioni

Accendi quelle che servono. Si fanno in quest'ordine:

| Azione | Scelte |
| :--- | :--- |
| **Riconosci testo** | — |
| **Intestazione e piè di pagina** | **Intestazione**, **Piè di pagina a sinistra**, **al centro** e **a destra**, con i segnaposto `{page}`, `{pages}`, `{date}`, `{file}` e `{bates}`; all'inizio il numero di pagina |
| **Filigrana** | **Testo** (all'inizio «BOZZA»), **Direzione** **Diagonale** o **Orizzontale**, **Opacità** |
| **Riduci dimensioni** | — |
| **Togli informazioni nascoste** | **Togli anche i commenti** |
| **Salva come PDF/A** | — |
| **Proteggi con una password** | **Password** |

Le azioni fanno quello che fanno i comandi con lo stesso nome nel documento: vedi [Pagine e contenuti](/progetti/nabu/docs/pagine-e-contenuti), [Oscurare e proteggere](/progetti/nabu/docs/oscurare-e-proteggere) e [Salvare, esportare e stampare](/progetti/nabu/docs/salvare-esportare-e-stampare). Un PDF/A non può avere una password: si sceglie una delle due. La password non si salva mai.

## Dove vanno i file

In **Salva**:

- **Accanto agli originali**: il file nuovo prende il nome dell'originale più quello che scrivi in **Aggiungi al nome** (all'inizio «-elaborato»). Se Nabu non può ancora scrivere in una di quelle cartelle, chiede di permetterlo (**Permetti**);
- **In una cartella**: scegli la **Cartella** con **Scegli…**.

Se un file con lo stesso nome c'è già, Nabu aggiunge un numero e non lo sovrascrive.

## Preset

Nel menu **Preset**, **Salva come preset…** dà un nome alle azioni scelte, per ritrovarle la volta dopo; dallo stesso menu un preset si sceglie o si elimina.

## Avviare e fermare

**Elabora** parte. L'elenco mostra lo stato di ogni file e in basso l'avanzamento; **Interrompi** ferma dopo il file in corso e salta gli altri. Alla fine un riepilogo dice quanti file sono stati elaborati, quali non ci sono riusciti (con il motivo nell'elenco) e quanti sono stati saltati; **Mostra nel Finder** apre la cartella dei risultati.

Per lavorare su un solo file senza aprire Nabu ci sono anche [Comandi Rapidi](/progetti/nabu/docs/comandi-rapidi-e-siri) e, su iPhone e iPad, l'[azione di Nabu](/progetti/nabu/docs/iphone-e-ipad).
