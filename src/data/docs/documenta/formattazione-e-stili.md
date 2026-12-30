---
title: "Formattazione e stili"
description: "Carattere, paragrafo, elenchi, tabulazioni, bordi e capolettera in Documenta; stili, direzione del testo e formattazione automatica come in Markdown."
project: "documenta"
order: 4
section: "Scrittura"
---

## Stili di paragrafo

Documenta ha undici stili di paragrafo: **Titolo**, **Sottotitolo**, da **Intestazione 1** a **Intestazione 6**, **Corpo**, **Citazione** e **Didascalia**. I primi nove hanno una scorciatoia, da <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>1</kbd> (Titolo) a <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>9</kbd> (Corpo).

L'aspetto di uno stile si cambia per ogni documento:

- **Formato › Stile paragrafo › Modifica stile…**: carattere, dimensione, grassetto, corsivo, colore e spaziatura prima e dopo. Il nuovo aspetto vale per questo documento e per i paragrafi che hanno già lo stile.
- **Aggiorna lo stile dalla selezione**: lo stile prende l'aspetto del paragrafo in cui si trova il cursore.

Cambiando uno stile, nei paragrafi cambia solo quello che coincideva con lo stile di prima: una parola in corsivo resta in corsivo.

**Stile seguente**: <kbd>Invio</kbd> alla fine di un Titolo, di un Sottotitolo, di un'Intestazione o di una Didascalia comincia un paragrafo in stile Corpo, come in Word e Pages. Nel mezzo del paragrafo le due parti restano dello stesso stile; dopo Corpo e Citazione lo stile resta quello.

## Stili di carattere

**Formato › Stile di carattere**: Enfasi, Forte, Codice e Citazione breve, o Nessuno stile di carattere. Si conservano nei file Word e ODT.

## Carattere

Dal menu **Formato › Carattere** e dalla sezione Font dell'inspector:

- **Grassetto** (<kbd>⌘</kbd> <kbd>B</kbd>), **Corsivo** (<kbd>⌘</kbd> <kbd>I</kbd>), **Sottolineato** (<kbd>⌘</kbd> <kbd>U</kbd>), **Barrato** e **Barrato doppio**.
- Sottolineatura singola, doppia, spessa, punteggiata, tratteggiata od ondulata, con un colore suo.
- **Maiuscoletto** e **Tutto maiuscolo**: il testo resta scritto com'è e si mostra in maiuscolo. **Maiuscole e minuscole** invece cambia davvero il testo (MAIUSCOLO, minuscolo, Iniziali Maiuscole, Come una frase).
- **Apice** (<kbd>⌃</kbd> <kbd>⌘</kbd> <kbd>=</kbd>) e **Pedice** (<kbd>⌃</kbd> <kbd>⌘</kbd> <kbd>-</kbd>), **Più grande** (<kbd>⌘</kbd> <kbd>+</kbd>) e **Più piccolo** (<kbd>⌘</kbd> <kbd>-</kbd>).
- Colore del testo, evidenziazione, spaziatura tra le lettere, **Effetti** (contorno delle lettere e ombra).
- **Copia stile** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>C</kbd>) e **Incolla stile** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>V</kbd>) portano carattere e paragrafo da un punto all'altro; **Rimuovi formattazione** riporta il testo allo stile del paragrafo. Su iPhone e iPad sono nella scheda Stile e nel menu dello stile sopra la tastiera.

## Paragrafo

- Allineamento: a sinistra (<kbd>⌘</kbd> <kbd>{</kbd>), centrato (<kbd>⌘</kbd> <kbd>|</kbd>), a destra (<kbd>⌘</kbd> <kbd>}</kbd>) o giustificato.
- Rientri: <kbd>⌘</kbd> <kbd>]</kbd> e <kbd>⌘</kbd> <kbd>[</kbd>, o i valori nell'inspector e sul righello.
- **Interlinea** singola, 1,15, 1,5 o doppia; spaziatura prima e dopo il paragrafo.
- **Sposta paragrafo su** e **giù** (<kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>↑</kbd> / <kbd>↓</kbd>) e **Ordina paragrafi** dalla A alla Z o dalla Z alla A.
- **Tabulazioni**: a sinistra, al centro, a destra o sui decimali, con riempitivo a puntini, trattini o linea. Senza tabulazioni scelte, ce n'è una ogni 1,27 cm. Si spostano anche trascinandole sul righello.
- **Bordi e sfondo**: riquadri pronti, linea continua, doppia, tratteggiata o punteggiata per ogni lato, colore e sfondo. Paragrafi consecutivi con lo stesso riquadro stanno in un riquadro solo.
- **Capolettera**: quante righe e quanti caratteri, nel testo o nel margine, e la distanza dal testo.
- **Direzione del paragrafo** (**Formato › Testo**, o la riga Direzione nell'inspector): da sinistra a destra o da destra a sinistra, per l'arabo e l'ebraico. Un paragrafo da destra a sinistra allineato a sinistra si allinea a destra. Si conserva in DOCX, ODT e RTF.

## Elenchi

**Elenco puntato** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>8</kbd>) ed **Elenco numerato** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>7</kbd>); nell'inspector anche lettere e numeri romani, maiuscoli o minuscoli, il simbolo dei punti, il numero di partenza e i numeri gerarchici come 1.1. All'inizio di una voce, <kbd>Tab</kbd> e <kbd>⇧</kbd> <kbd>Tab</kbd> la spostano di un livello.

## Formattazione automatica come in Markdown

Mentre scrivi, alcuni segni di Markdown diventano formattazione. All'inizio di un paragrafo in stile Corpo, seguiti da uno spazio:

- da `#` a `######`: da Intestazione 1 a Intestazione 6;
- `-`, `*` o `+`: elenco puntato;
- `1.` o `1)`: elenco numerato;
- `>`: stile Citazione.

Nel testo, `**testo**` o `__testo__` diventa grassetto, `*testo*` o `_testo_` corsivo, `~~testo~~` barrato e `` `testo` `` lo stile di carattere Codice. I segni spariscono e il primo **Annulla** li rimette. Non vale nelle tabelle e quando la registrazione delle modifiche è attiva. Si spegne in **Impostazioni › Scrittura › Formattazione automatica come in Markdown**.

## Lingua del testo

**Formato › Lingua** dà una lingua a una parte del testo: il controllo ortografico usa il dizionario di quella lingua. **Usa per tutto il documento** la mette a tutto il testo; la voce per non controllare il testo serve per codice, nomi e citazioni. La lingua si conserva nei file Word e ODT.
