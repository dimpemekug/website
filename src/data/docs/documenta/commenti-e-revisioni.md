---
title: "Commenti e revisioni"
description: "Commenti e revisioni in Documenta: commenti da risolvere, modifiche da accettare o rifiutare, Incolla come modifiche, confronto tra versioni e copia pulita."
project: "documenta"
order: 10
section: "Revisione"
---

## Commenti

- **Inserisci › Commento** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>K</kbd>) mette un commento sul testo selezionato.
- Il testo commentato è evidenziato in giallo (solo sullo schermo) e un fumetto nel margine destro della pagina apre il commento, con autore, data, testo e risposte. Lì si modifica, si elimina o si risponde.
- L'autore è il nome dell'utente del Mac; su iPhone e iPad si sceglie nelle Impostazioni dell'app.

### Risolvere un commento

Quando una discussione è chiusa, **Risolvi** nella finestra del commento la risolve: il commento resta nel documento, ma il testo non è più evidenziato e nel margine resta un segno grigio. **Riapri** lo riporta tra quelli aperti. Sul Mac si modifica, si risolve e si elimina anche con il tasto destro sul testo commentato.

Nel menu **Modifica › Revisioni**:

- **Commento successivo** e **Commento precedente** passano da un commento aperto all'altro;
- **Risolvi e passa al successivo** risolve il commento del cursore e va al prossimo.

Quando ci sono commenti aperti, la barra di stato ne mostra il numero, con un menu che ha gli stessi comandi.

### L'elenco dei commenti

**Vista › Mostra commenti** apre la barra laterale sulla scheda **Commenti**, accanto a **Struttura**. L'elenco si filtra in **Aperti** e **Risolti**; ogni voce ha autore, data, testo commentato, commento e numero di risposte. Un clic porta al testo, un doppio clic apre il commento, il menu contestuale lo risolve, lo riapre o lo elimina.

I commenti si conservano in DOCX e ODT, anche risolti, e si leggono da quelli scritti in Word e LibreOffice. Si conservano la formattazione del carattere (grassetto, corsivo, colori…), anche in RTF, e le risposte. In RTF e DOC i commenti diventano annotazioni di Word; nel DOC quelli risolti tornano aperti. Nel testo semplice si perdono.

## Registrare le modifiche

**Modifica › Revisioni › Registra le modifiche** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>E</kbd>) accende la registrazione per il documento; la barra di stato lo segnala e un clic sull'avviso la spegne.

Con la registrazione attiva:

- il testo scritto, incollato o trascinato è un **inserimento**, sottolineato nel colore dell'autore;
- il testo cancellato o sostituito resta, **barrato**;
- una barra nel margine sinistro segna i paragrafi cambiati;
- un cambio di formattazione (grassetto, carattere, colore, stile…) si segna con la formattazione di prima;
- si registrano anche le cancellazioni di paragrafi interi e di righe di tabella.

Cancellare il proprio testo appena inserito lo toglie davvero. Le modifiche che l'app fa da sé, come l'aggiornamento di un sommario, non si registrano. Passando con il puntatore su una revisione si vede chi l'ha fatta e quando; i segni si vedono anche in stampa, come in Word.

## Accettare e rifiutare

Dal menu **Modifica › Revisioni** o dal menu contestuale:

- **Accetta revisione** e **Rifiuta revisione**: quelle nella selezione, o quella del cursore;
- **Accetta tutte le revisioni** e **Rifiuta tutte le revisioni**;
- **Revisione successiva** e **Revisione precedente** per scorrerle.

Ogni comando si annulla in un solo passo.

## Compatibilità

- In **DOCX** le revisioni si leggono e si scrivono come quelle di Word.
- In **ODT**, un cambio di formattazione salvato da LibreOffice si può solo accettare, perché ODF non salva la formattazione di prima (Documenta la aggiunge ai suoi file). I cambi di paragrafo salvati in ODT si riaprono in Documenta, mentre LibreOffice li mostra come cambi di formattazione; una cancellazione su più paragrafi tiene lo stile di ogni paragrafo.
- In **RTF** restano tutte le revisioni, anche quelle scritte da Word, con la formattazione di prima nei cambi di formattazione.
- In **DOC** restano inserimenti, cancellazioni e cambi di formattazione e di paragrafo; questi ultimi si possono solo accettare, perché il `.doc` non salva la formattazione di prima. Le righe di tabella aggiunte o tolte diventano testo inserito o cancellato.
- Nel testo semplice e nelle esportazioni resta il testo con tutte le revisioni accettate.

In un documento di Word protetto la registrazione può essere obbligata o le revisioni bloccate: vedi [Protezione e campi modulo](/progetti/documenta/docs/protezione-e-campi-modulo).

## Incolla come modifiche

Serve a riportare nel documento un testo riscritto altrove, da un collega, dagli Strumenti di scrittura o da un'altra app. Seleziona il testo di partenza, copia la versione nuova e scegli **Modifica › Incolla come modifiche** (<kbd>⌃</kbd> <kbd>⌘</kbd> <kbd>V</kbd>); su iPhone e iPad la voce è nel menu che compare sul testo selezionato.

Documenta confronta le due versioni parola per parola, come **Confronta con una versione precedente…**, e cambia solo le parole diverse, come revisioni da accettare o rifiutare una per una. Immagini, campi e note della selezione restano al loro posto. La registrazione delle modifiche torna com'era prima e un solo **Annulla** toglie tutto.

## Confrontare con una versione precedente

**Archivio › Confronta con una versione precedente…** chiede il file della versione di prima (DOCX, ODT, RTF, DOC, Markdown o testo semplice) e apre un documento nuovo: la versione di oggi, con le differenze come revisioni, il testo tolto barrato e quello nuovo sottolineato. Si accettano e si rifiutano come le altre.

- Un paragrafo cambiato si confronta parola per parola; se è cambiato quasi tutto, diventa un paragrafo cancellato e uno inserito.
- I cambi di formattazione e di paragrafo (stile, allineamento, rientri) diventano revisioni di formattazione; le tabelle con le stesse righe e colonne si confrontano cella per cella.
- Le revisioni che i due file avevano già si accettano prima del confronto.

## Copia pulita

Se il documento ha revisioni o commenti aperti, **Stampa…** ed **Esporta come PDF…** chiedono come procedere: **Stampa copia pulita** (o **Esporta copia pulita**) accetta le revisioni e toglie i commenti solo nella copia, **Stampa com'è** la lascia come la vedi. Il documento non cambia.
