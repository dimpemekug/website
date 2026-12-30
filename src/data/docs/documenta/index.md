---
title: "Introduzione a Documenta"
description: "Cos'è Documenta, l'elaboratore di testi per Mac: requisiti, finestra del documento, inspector, barra di stato e principi dell'app."
project: "documenta"
order: 1
section: "Iniziare"
---

## Cos'è Documenta

**Documenta** è un elaboratore di testi per Mac, iPhone e iPad, scritto in SwiftUI con AppKit sul Mac e UIKit su iPhone e iPad. Si scrive su pagine impaginate come sulla carta e si aprono, modificano e salvano i documenti nel loro formato: Word (`.docx` e `.doc`), OpenDocument (`.odt`), RTF, Markdown e testo semplice.

**Requisiti**: sul Mac macOS 15 Sequoia o successivo e un chip Apple (Apple silicon: l'app non gira sui Mac con Intel); su iPhone e iPad iOS e iPadOS 26 o successivo. L'interfaccia è in italiano e in inglese; sul Mac la lingua si sceglie in **Impostazioni › Generali › Lingua dell'app** (serve riavviare l'app).

Questa guida descrive l'app per Mac; cosa cambia su iPhone e iPad è in [iPhone e iPad](/progetti/documenta/docs/iphone-e-ipad).

## Principi

1. **Il file resta nel suo formato.** DOCX e ODT hanno un lettore e uno scrittore propri: non passano dagli importatori di macOS, che perdono immagini, link e tabelle. Un documento aperto si salva nello stesso formato. Cosa si conserva formato per formato è in [Formati e compatibilità](/progetti/documenta/docs/formati-e-compatibilita).
2. **Niente server.** L'app non si collega a server, né propri né di terzi: niente account, analytics o SDK di terze parti. Sul Mac la sandbox ha il solo permesso di connessione in uscita, che chiede WebKit per disegnare i diagrammi Mermaid dei Markdown: il disegno avviene nell'app, senza rete. I documenti restano sul dispositivo, nella cartella Documenta del tuo iCloud Drive o nel servizio cloud che scegli tu.
3. **Sempre annullabile.** Annulla e ripristina non hanno limiti; anche le operazioni su tabelle, oggetti e capitoli si annullano in un solo passo.

## La finestra del documento

- **Barra degli strumenti**: a destra del titolo, che resta sempre intero, stile di paragrafo, font e dimensione, grassetto, corsivo, sottolineato, colore ed evidenziazione, allineamento, interlinea, rientri, elenchi, tabella, casella di testo, forme e il pulsante <kbd>+</kbd> per gli altri inserimenti; all'estremità destra Trova, Focus e il pulsante dell'inspector. Nelle finestre strette i comandi meno usati passano nel menu <kbd>+</kbd> o restano nell'inspector e nel menu Formato.
- **Barra laterale** (a sinistra): la **Struttura** dei titoli (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>O</kbd>), rientrati per livello, e l'elenco dei **Commenti** (**Vista › Mostra commenti**). Vedi [Documenti lunghi](/progetti/documenta/docs/documenti-lunghi) e [Commenti e revisioni](/progetti/documenta/docs/commenti-e-revisioni).
- **Inspector** (a destra, <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>I</kbd>): raccoglie testo, paragrafo, pagina, documento e l'oggetto o la tabella selezionati. Si riapre largo come l'hai lasciato. In **Impostazioni › Aspetto › Disposizione dell'inspector** si sceglie come mostrarlo:
  - **Riquadri** (la scelta iniziale): le schede di Pages con le sezioni in riquadri arrotondati, come su iPad;
  - **Schede**: Stile, Pagina e Documento, come in Pages, più una scheda per la tabella o l'oggetto selezionato;
  - **Sezioni**: una colonna di sezioni da aprire e chiudere;
  - **Icone**: una barra con un'icona per categoria; il pannello Tabella compare quando il cursore è in una tabella.
- **Barra di stato** (in basso): pagina corrente e totale (un clic apre Vai alla pagina), parole e caratteri, anche della selezione, l'obiettivo di parole, i commenti aperti, l'avviso quando la registrazione delle modifiche è attiva, i pulsanti Pagina singola e Due pagine e lo zoom.

## Vista

Dal menu **Vista**:

- **Zoom** dal 25% al 400%: Ingrandisci (<kbd>⌘</kbd> <kbd>></kbd>), Riduci (<kbd>⌘</kbd> <kbd><</kbd>), Dimensione reale (<kbd>⌘</kbd> <kbd>0</kbd>) e Adatta alla larghezza.
- **Disposizione delle pagine**: pagina singola, due pagine affiancate o automatico, che le affianca quando la finestra è abbastanza larga.
- **Senza pagina** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>P</kbd>): un foglio continuo. Stampa e PDF restano divisi in pagine.
- **Aspetto della pagina**: Automatico, Chiaro, Seppia, Grigio o Scuro. I fogli Seppia e Grigio e la pagina scura valgono solo sullo schermo: stampa e file restano in nero su bianco.
- **Modalità Focus** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>F</kbd>): i pannelli si nascondono e il testo fuori dal paragrafo del cursore si schiarisce, note e immagini comprese.
- **Macchina da scrivere** (<kbd>⌃</kbd> <kbd>⌘</kbd> <kbd>T</kbd>): mentre scrivi o muovi il cursore con la tastiera, la riga del cursore resta a metà della finestra.
- **Analisi del testo**: Nessuna, **Sintassi** o **Aiuti alla scrittura**; vedi [Controllo e analisi del testo](/progetti/documenta/docs/controllo-e-analisi-del-testo).
- **Mostra righello** (<kbd>⌘</kbd> <kbd>R</kbd>) e **Mostra conteggio parole**.

## Prossimi passi

- [Formati e compatibilità](/progetti/documenta/docs/formati-e-compatibilita): cosa si apre, cosa si salva e cosa si perde.
- [Pagine, intestazioni e sezioni](/progetti/documenta/docs/pagine-intestazioni-e-sezioni): carta, margini, colonne, piè di pagina.
- [Formattazione e stili](/progetti/documenta/docs/formattazione-e-stili): carattere, paragrafo, elenchi, stili.
- [Documenti lunghi](/progetti/documenta/docs/documenti-lunghi): titoli numerati, sommario, didascalie, note.
- [Citazioni e bibliografia](/progetti/documenta/docs/citazioni-e-bibliografia): fonti da un file BibTeX.
- [Tabelle](/progetti/documenta/docs/tabelle), [Oggetti sulla pagina](/progetti/documenta/docs/oggetti-sulla-pagina) ed [Equazioni](/progetti/documenta/docs/equazioni).
- [Commenti e revisioni](/progetti/documenta/docs/commenti-e-revisioni): commenti risolti, confronto tra versioni, copia pulita.
- [Controllo e analisi del testo](/progetti/documenta/docs/controllo-e-analisi-del-testo): Controlla documento, Sintassi, aiuti alla scrittura.
- [Protezione e campi modulo](/progetti/documenta/docs/protezione-e-campi-modulo): documenti protetti e moduli di Word.
- [Modelli, salvataggio e impostazioni](/progetti/documenta/docs/modelli-esportazione-e-impostazioni).
- [iPhone e iPad](/progetti/documenta/docs/iphone-e-ipad): l'app per iPhone e iPad e le differenze dal Mac.
- [Scorciatoie da tastiera](/progetti/documenta/docs/scorciatoie).
