---
title: "Pagine, intestazioni e sezioni"
description: "Carta, margini e orientamento, intestazioni e piè di pagina sulla pagina, colonne di testo, sezioni, bordo, filigrana e numeri di riga in Documenta."
project: "documenta"
order: 3
section: "Scrittura"
---

Le impostazioni della pagina stanno nella scheda **Pagina** dell'inspector; le più usate anche nel menu **Formato › Pagina**.

## Carta, margini e orientamento

- **Formato carta**: A3, A4, A5, B5, US Letter, US Legal e Tabloid, o una misura personalizzata.
- **Verticale** od **Orizzontale**.
- **Margini** nella sezione Carta e margini, in centimetri, pollici o punti (**Impostazioni › Pagina › Unità di misura**).
- **Margini speculari**: per la stampa fronte e retro, i margini A sinistra e A destra diventano **Interno** ed **Esterno** e si scambiano sulle pagine pari. **Rilegatura** aggiunge spazio sul lato interno, per la rilegatura.

Per i documenti nuovi carta, orientamento e margini si scelgono in **Impostazioni › Pagina › Documenti nuovi**. Da lì si accendono anche le **guide di layout** (i margini dell'area di testo) e le **guide delle colonne**, che non si stampano.

## Intestazioni e piè di pagina

Si accendono con **Formato › Pagina › Intestazione** e **Piè di pagina**, o con le caselle della scheda Pagina. Ognuno ha tre parti: sinistra, centro e destra; con **Intestazioni su tre colonne** spento c'è un solo campo a tutta larghezza.

- Si scrivono **direttamente sulla pagina**: doppio clic nel margine superiore o inferiore. <kbd>Invio</kbd>, <kbd>Esc</kbd> o un clic altrove chiudono il campo; la modifica vale per tutte le pagine.
- Il numero di pagina e il totale si scrivono come `{pagina}` e `{pagine}` (con l'interfaccia in inglese `{page}` e `{pages}`): per esempio `Pagina {pagina} di {pagine}`.
- `{capitolo}` (in inglese `{chapter}`) mostra il **titolo del capitolo**: la prima Intestazione 1 della pagina o, se non ce n'è, l'ultima prima; `{file}` mostra il **nome del file**, senza estensione. Nei file Word diventano i campi STYLEREF e FILENAME, in ODT quelli del capitolo e del nome del file.
- Con un campo solo a tutta larghezza, il menu **Inserisci il numero di pagina** dell'inspector (l'icona #) aggiunge Numero di pagina, Numero di pagine, Pagina N di M, Titolo del capitolo e Nome del file; su iPhone e iPad lo stesso menu è nella pagina Intestazione e piè di pagina della scheda Pagina.
- Con il cursore in un'intestazione o in un piè di pagina, sulla pagina o nell'inspector, anche **Inserisci › Campo › Numero di pagina** e **Numero di pagine**, **Data** e **Ora** scrivono lì.
- **Prima pagina diversa** e **Pagine pari diverse** danno un'intestazione e un piè di pagina propri alla prima pagina e alle pagine pari.
- La distanza dal bordo del foglio si cambia nella scheda Pagina; se non la scegli, l'intestazione sta a metà del margine.

I campi si inseriscono anche nel testo con **Inserisci › Campo**: Numero di pagina, Numero di pagine e Data di oggi (si aggiorna).

## Colonne di testo

Nella sezione **Colonne di testo** della scheda Pagina: da una a tre colonne, **Spazio tra le colonne** e, togliendo **Larghezze uguali**, la larghezza di ogni colonna. Senza pagina il testo va su una colonna sola.

## Sezioni

Una sezione è una parte del documento con carta, orientamento, margini, colonne, intestazioni e numeri di pagina suoi.

- **Inserisci › Interruzione di sezione**: la nuova sezione comincia su una pagina nuova.
- **Inserisci › Interruzione di sezione nella stessa pagina**: utile per passare da una a due colonne a metà pagina.

Nella sezione **Sezione** della scheda Pagina, **Comincia** sceglie tra Su una pagina nuova e Nella stessa pagina. Nella stessa pagina cambiano solo le colonne: carta, margini e intestazioni cambiano dalla pagina seguente. Le sezioni dei file Word che cominciano su una pagina pari o dispari si conservano: quando il numero di pagina non torna, la sezione prima finisce con una pagina vuota, come in Word.

In stampa si usa il foglio della prima pagina: le pagine in orizzontale si ruotano e quelle più grandi del foglio si riducono invece di uscire tagliate. Il PDF tiene le pagine come sono.

## Bordo, filigrana, numeri di riga

- **Bordo pagina**: lati, stile, colore, spessore e distanza dal foglio o dal testo; su tutte le pagine, solo sulla prima o tranne la prima. Il bordo non sposta il testo.
- **Filigrana** (**Formato › Pagina › Filigrana**): un testo, anche uno pronto (BOZZA, RISERVATO, COPIA, URGENTE, NON COPIARE), o un'immagine.
- **Numeri di riga**: ogni quante righe, distanza dal testo e numerazione da capo su ogni pagina o di seguito. Si contano le righe del testo, non quelle delle tabelle; si vedono sullo schermo e in stampa.
- **Sillabazione automatica**, sempre nella scheda Pagina.

## Interruzioni

- **Interruzione di pagina**: <kbd>⌘</kbd> <kbd>↩</kbd>.
- **Interruzione di colonna**: <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↩</kbd>, il testo riprende in cima alla colonna seguente.
- **Interruzione di riga**: <kbd>⇧</kbd> <kbd>↩</kbd>, una riga nuova nello stesso paragrafo.
