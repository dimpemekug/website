---
title: "Formati e compatibilità"
description: "I formati che Documenta apre e salva (DOCX, ODT, DOC, RTF, Markdown con Mermaid, testo), l'avviso delle parti non tenute, le esportazioni e i limiti noti."
project: "documenta"
order: 2
section: "Iniziare"
---

## Formati dei documenti

| Formato | Apre | Salva | Come |
|---|---|---|---|
| Documento Word (`.docx`) | ✓ | ✓ | lettore e scrittore propri di Documenta, anche per i file protetti da password |
| Testo OpenDocument (`.odt`) | ✓ | ✓ | lettore e scrittore propri di Documenta |
| Markdown (`.md`) | ✓ | ✓ | lettore e scrittore propri di Documenta |
| Documento Word 97-2004 (`.doc`) | ✓ | ✓ | lettore e scrittore propri di Documenta, gli stessi su Mac, iPhone e iPad |
| Testo formattato (`.rtf`) | ✓ | ✓ | Documenta, o il sistema per i file più semplici |
| Testo formattato con allegati (`.rtfd`) | ✓ (Mac) | ✓ (Mac) | macOS, con le immagini |
| Testo semplice (`.txt`) | ✓ | ✓ | |

Un documento aperto si salva nel suo formato, sul Mac come su iPhone e iPad. Per i documenti nuovi il formato proposto al primo salvataggio si sceglie in **Impostazioni › File › Formato predefinito per i nuovi documenti** (DOCX all'inizio). I modelli di Word (`.dotx`) si usano come modelli personali: vedi [Modelli, salvataggio e impostazioni](/progetti/documenta/docs/modelli-esportazione-e-impostazioni).

## Cosa si conserva in DOCX e ODT

Stili di paragrafo e di carattere, elenchi su più livelli, tabelle (anche annidate, con celle unite, bordi e sfondi), immagini, link e segnalibri, note a piè di pagina e di chiusura, intestazioni e piè di pagina (anche diversi sulla prima pagina e sulle pagine pari), campi (numero di pagina, numero di pagine, data, titolo del capitolo, nome del file, riferimenti), sommario e indice delle figure, sezioni, colonne, bordo della pagina, filigrana, capolettera, oggetti sulla pagina, WordArt, equazioni, commenti (anche risolti, con la formattazione) e revisioni, la lingua del testo.

Restano anche la protezione dei documenti di Word, le sezioni protette, i campi modulo e gli oggetti incorporati o collegati a un file esterno (fogli di Excel, oggetti di LibreOffice…), che si vedono con la loro anteprima. Documenta applica la protezione: vedi [Protezione e campi modulo](/progetti/documenta/docs/protezione-e-campi-modulo), che spiega anche i DOCX protetti da password.

Se un documento usa font non installati, una barra sopra le pagine lo segnala: il testo usa un font simile e, salvando, il documento conserva i font originali. Quando macOS offre quei font, si scaricano con un clic. L'avviso si spegne in **Impostazioni › File**.

## Parti che Documenta non tiene

Aprendo un DOCX, un ODT o un Markdown che contiene parti che Documenta non gestisce, compare l'avviso **Documenta non può tenere tutto questo file**, con l'elenco delle parti; **Dettagli** spiega cosa succede a ognuna. Sul Mac è una barra sotto le pagine, su iPhone e iPad un avviso. Torna ogni volta che apri il file: per conservare quelle parti, tieni una copia del file originale.

| Parte | Cosa succede |
|---|---|
| Grafici di Word e di LibreOffice | si vedono come immagine disegnata dai valori salvati e restano un'immagine quando salvi; un grafico di LibreOffice che Documenta non sa disegnare non si vede e si perde |
| Diagrammi SmartArt | si vedono come forme con il loro testo e restano forme |
| Immagini collegate di Markdown | al loro posto resta il testo alternativo |

## Markdown

I file Markdown si aprono e si salvano come gli altri documenti, con titoli, elenchi, tabelle, link ed equazioni. Le immagini di un Markdown sono file separati: all'apertura al loro posto c'è il testo alternativo, e **Mostra immagini…** nell'avviso chiede la cartella che le contiene. Documenta ricorda la cartella e le carica da sola le volte seguenti. Salvando, le immagini prese dalla cartella tornano link al loro file; quelle aggiunte in Documenta finiscono dentro il file.

I **diagrammi Mermaid** (i blocchi ```` ```mermaid ````) si vedono disegnati sulla pagina: all'apertura compare un riquadro con il testo del diagramma, poi il disegno. Salvando in Markdown il diagramma torna il suo blocco di testo; negli altri formati e nelle esportazioni resta un'immagine. Il disegno lo fa mermaid.js, incluso nell'app, senza collegarsi a Internet; sul Mac l'app ha il permesso di connessione in uscita della sandbox perché lo chiede WebKit, il motore che disegna il diagramma.

## RTF, DOC e testo semplice

Questi formati hanno meno strumenti di DOCX e ODT.

- **RTF**: quando il documento ha sezioni, immagini, equazioni, formule, campi modulo, oggetti sulla pagina, commenti o revisioni, Documenta scrive e rilegge l'RTF da sé; gli altri file passano dal sistema. Restano le sezioni, i commenti come annotazioni di Word (con la formattazione, le risposte e lo stato di risolto), le revisioni come quelle di Word (anche i cambi di formattazione e di paragrafo, con la formattazione di prima), i campi e le formule come campi di Word, i campi modulo, le equazioni di Word, e caselle di testo, forme, immagini sulla pagina, gruppi e WordArt come forme di Word. Vale anche per gli RTF scritti da Word.
- **DOC**: restano pagina, margini, bordo, colonne, sezioni, intestazioni e piè di pagina con i numeri di pagina, elenchi, note a piè di pagina e di chiusura, commenti (come annotazioni di Word), revisioni, campi di Word (formule, numeri di pagina, riferimenti), campi modulo, immagini e oggetti sulla pagina. I cambi di formattazione registrati nel `.doc` si possono solo accettare, perché il formato non salva la formattazione di prima; i commenti risolti tornano aperti; le equazioni diventano immagini.
- **Testo semplice**: resta il testo con le revisioni accettate; i commenti si perdono, le caselle di testo diventano testo, le forme si perdono e le equazioni restano come LaTeX tra `$`.

## Esportazioni

Dal menu **Archivio**:

- **Esporta come PDF…**, con le pagine come sullo schermo (anche di misure diverse, se il documento ha sezioni con carta diversa).
- **Esporta come pagina web…**: un solo file HTML con le immagini dentro, titoli dagli stili, tabelle (anche con celle unite), elenchi, equazioni e note in fondo.
- **Esporta come Markdown…**.
- **Esporta come EPUB…**: un EPUB 3 con un capitolo per ogni Titolo e Intestazione 1.
- **Stampa…** (<kbd>⌘</kbd> <kbd>P</kbd>) con il pannello di sistema.

Con commenti o revisioni nel documento, stampa e PDF chiedono se uscire in **copia pulita**, senza commenti e con le revisioni accettate, o come il documento appare; il documento non cambia. Vedi [Commenti e revisioni](/progetti/documenta/docs/commenti-e-revisioni).

**Riduci dimensione delle immagini…** ricampiona le immagini più grandi di come appaiono, a 150 ppi (schermo e posta) o 220 ppi (stampa); le foto diventano JPEG, le GIF restano come sono.

## Limiti noti

- Un cambio di formattazione registrato da LibreOffice si può solo accettare: ODF non salva la formattazione di prima (Documenta la aggiunge ai suoi file).
- Oggetti incorporati: Documenta non li apre, ma li mostra con la loro anteprima e li rimette nel file. Fra DOCX e ODT passano solo quelli salvati come archivio OLE; gli altri, nell'altro formato, restano un'immagine.
- Sezioni: nella stessa pagina cambiano le colonne e i margini a sinistra e a destra; margini in alto e in basso e intestazioni cambiano dalla pagina seguente, e con un'altra carta la sezione comincia sulla pagina seguente, come in Word.
- Il controllo grammaticale di macOS non segue la lingua scelta per una parte del testo (l'ortografia sì).
