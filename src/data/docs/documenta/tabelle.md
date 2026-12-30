---
title: "Tabelle"
description: "Tabelle in Documenta: inserimento, righe e colonne, celle unite, bordi e sfondi, stili pronti, intestazione ripetuta, ordinamento e formule come =SUM(ABOVE)."
project: "documenta"
order: 7
section: "Tabelle e oggetti"
---

## Inserire una tabella

- **Inserisci › Tabella…** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>T</kbd>) o il pulsante della tabella nella barra degli strumenti: righe e colonne si scelgono su una griglia.
- **Inserisci › Converti in tabella** trasforma il testo selezionato in tabella, con il separatore automatico o uno scelto. **Formato › Tabella › Converti in testo** fa il contrario. Su iPhone e iPad **Converti in tabella** è nel menu **+ › Tabella** e **Converti in testo** nel menu della tabella.
- **Dati da un foglio di calcolo**: le righe copiate da Excel, Numbers o Fogli Google si incollano come tabella, sul Mac come su iPhone e iPad. Vale per un testo con le tabulazioni su almeno due righe, con lo stesso numero di colonne in tutte; dentro una tabella si incolla il testo. Un **Annulla** toglie la tabella intera.

Con il cursore in una tabella compaiono il menu **Formato › Tabella** e la scheda **Tabella** dell'inspector; sul Mac i comandi per righe, colonne e celle sono anche nel menu del tasto destro.

## Righe, colonne e celle

- **Inserisci riga sopra** o **sotto**, **Inserisci colonna a sinistra** o **a destra**; **Elimina riga**, **Elimina colonna**, **Elimina tabella**.
- **Unisci celle** su due o più celle selezionate, anche in verticale; **Separa le celle unite**, **Dividi in due colonne** o **in due righe**.
- **Colonne uguali** distribuisce la larghezza; nell'inspector si cambiano anche la larghezza di una cella, la posizione della tabella e il margine interno delle celle.
- Le tabelle si possono mettere una dentro l'altra.

## Bordi, sfondi e stili

- **Bordi**: riquadri pronti dal menu, oppure colore, spessore e lati della cella nell'inspector. Sfondo, lati e allineamento verticale del testo valgono per le celle selezionate.
- **Stile tabella**: Griglia, Intestazione colorata, Righe alternate, Solo righe, Senza bordi.
- **Ripeti la prima riga in ogni pagina**: l'intestazione torna in cima a ogni pagina su cui la tabella continua.

## Ordinare le righe

**Formato › Tabella › Ordina righe**, dalla A alla Z o dalla Z alla A, per la colonna del cursore. Testo, numeri e date si ordinano ciascuno per il suo tipo; la riga d'intestazione resta ferma.

## Formule

**Formato › Tabella › Formula** mette nella cella un risultato calcolato:

- **Somma**, **Media**, **Minimo**, **Massimo** e **Conteggio** delle celle sopra o a sinistra, come `=SUM(ABOVE)` o `=AVERAGE(LEFT)` di Word;
- **Su celle indicate…**: colonne A, B, C… da sinistra e righe 1, 2, 3… dall'alto. `A1:B3` è un rettangolo; più celle o intervalli si separano con il punto e virgola.

Le formule si ricalcolano quando la tabella cambia; **Aggiorna formule** le ricalcola a richiesta. Il risultato usa il formato dei numeri delle celle, con la valuta e il separatore dei decimali che trova. Su iPhone e iPad le formule sono nel menu Tabella e nella scheda Tabella del foglio Formato. In RTF restano campi di Word, che Word ricalcola; in DOC e testo semplice resta solo il risultato; in ODT una formula in una cella che ha anche altro testo la ritrova Documenta, ma non LibreOffice.
