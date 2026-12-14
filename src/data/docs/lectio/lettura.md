---
title: "Lettura"
description: "Leggere con Lectio: formati, testo, indice, segnalibri, note e link, evidenziazioni nel file dei ritagli, barra di stato, tempo rimanente e modalità notte."
project: "lectio"
order: 4
section: "Funzionalità"
---

## Formati

- **EPUB, MOBI, FB2 e TXT** vengono impaginati sullo schermo con le impostazioni di testo.
- **PDF**: ogni pagina è ritagliata sul contenuto e adattata alla larghezza dello schermo. Una pagina troppo alta si mostra in più pezzi che si sovrappongono un poco, e i tasti pagina passano da un pezzo all'altro. Per i PDF non c'è il menu **Testo**.

I libri con DRM e i formati Kindle (AZW, KFX) non si aprono.

## Girare le pagine

- **Pagina avanti**: i tasti pagina avanti ai lati, **giù** o il **centro** del tasto a 5 direzioni.
- **Pagina indietro**: i tasti pagina indietro o **su**.
- **Sinistra** e **destra** vanno all'inizio del capitolo precedente o successivo, seguendo l'indice quando il libro ne ha uno. In Impostazioni › **Tasti sinistra/destra** puoi farli diventare tasti pagina.
- **Indietro** chiude il libro e torna dove l'avevi aperto; **Home** torna alla Home.

La posizione viene salvata ogni 10 pagine o ogni minuto, e sempre quando chiudi il libro, prima della schermata di riposo e prima del collegamento USB. Resta giusta anche se cambi carattere o margini.

Lectio tiene pronte la pagina precedente e la successiva, così si gira veloce in entrambi i versi. Ogni 6 pagine (valore predefinito) fa un refresh completo dello schermo per togliere le ombre dell'e-ink; si cambia in Impostazioni › **Refresh completo**.

## Il menu del libro

**Menu** durante la lettura apre il menu con il titolo del libro:

| Voce | Cosa fa |
|---|---|
| **Indice** | l'indice del libro, con la voce in corso già scelta (solo se il libro ha un indice) |
| **Vai a %** | sceglie una percentuale: sinistra e destra cambiano di 1, su e giù di 10 |
| **Aggiungi segnalibro** / **Rimuovi segnalibro** | un angolo piegato in alto a destra segna la pagina; fino a 40 segnalibri per libro |
| **Segnalibri** | l'elenco dei segnalibri, con la percentuale (solo se ce ne sono) |
| **Tempo rimanente** | il tempo per finire il capitolo e il libro, e la velocità misurata in secondi per pagina |
| **Testo** | le impostazioni del testo (non per i PDF) |
| **Modalità notte** | testo bianco su nero, sì o no |
| **Barra di stato** | sì o no |
| **Note e link** | i link interni della pagina (solo se la pagina ne ha) |
| **Evidenzia** | sceglie un passo da evidenziare |
| **Evidenziazioni** | i passi evidenziati nel libro (solo se ce ne sono) |
| **Screenshot** | salva la pagina, senza il menu, in `screenshots/` come PNG |
| **Torna ai libri** | chiude il libro |

## Testo

**Menu › Testo** cambia l'aspetto del testo. Le stesse voci sono anche nelle Impostazioni.

| Voce | Valori | Predefinito |
|---|---|---|
| **Carattere** | 16, 18, 20, 22, 24, 28, 32 px | 22 px |
| **Tipo di carattere** | Del libro, Con grazie, Senza grazie | Del libro |
| **Allineamento** | Del libro, Giustificato, A sinistra | Del libro |
| **Stile del libro** | sì, no (usa o ignora il CSS del libro) | sì |
| **Margini** | Stretti, Normali, Ampi | Normali |
| **Interlinea** | Originale, Ampia, Molto ampia | Originale |

Dopo ogni cambio Lectio impagina di nuovo il libro e torna allo stesso punto.

## Navigazione

- **Indice**: le voci sono rientrate secondo il livello; il centro va alla voce scelta.
- **Vai a %**: va alla percentuale scelta del libro.
- **Segnalibri**: il centro su un segnalibro porta a quella pagina. Come sul Kindle, ogni segnalibro finisce anche nel file dei ritagli («Il tuo segnalibro al 34%», in inglese «Your Bookmark at 34%»); toglierlo non cancella la sua voce.

I segnalibri messi con il software Amazon, che stanno nel file dei ritagli come «Segnalibro Pos. 3120», si possono portare in Lectio dal computer con lo script `scripts/kindle_bookmarks.py` del repository: legge il testo a quella posizione nel MOBI del libro, cerca le stesse parole nel suo EPUB e aggiunge lì un segnalibro («Kindle, pos. 3120»). Senza `--write` mostra solo cosa farebbe; rilanciato, non aggiunge niente due volte.

## Note e link

**Menu › Note e link** evidenzia uno alla volta i link interni della pagina, come una nota a piè di pagina o una voce dell'indice dentro il libro. Il tasto a 5 direzioni sceglie, **OK** (il centro) segue il link, **Indietro** chiude. I link verso il web vengono ignorati.

Dopo aver seguito un link, **Indietro** riporta alla pagina da cui eri partito invece di chiudere il libro.

## Evidenziazioni

**Menu › Evidenzia** sceglie un passo della pagina, parola per parola:

1. sinistra e destra (o i tasti pagina) passano da una parola all'altra, su e giù cambiano riga; **OK** sulla prima parola;
2. poi muoviti fino all'ultima parola e premi **OK** per evidenziare.

Il passo resta sulla pagina con uno sfondo grigio chiaro, e si ritrova anche dopo un cambio di carattere o di margini. Viene aggiunto anche in fondo al file dei ritagli, nello stesso formato del Kindle (titolo e autore, percentuale e data, il testo), così puoi leggerlo dal computer. Con Lectio in italiano il file è **`documents/I miei ritagli.txt`**, quello che usa un Kindle italiano, scritto allo stesso modo («La tua evidenziazione al 34% | Aggiunto il …»), così i nuovi passi si uniscono a quelli fatti prima di Lectio; in inglese è **`documents/My Clippings.txt`**. Fino a 64 evidenziazioni per libro.

**Menu › Evidenziazioni** elenca i passi con la loro percentuale: per ognuno puoi scegliere **Vai lì** oppure **Togli l'evidenziazione**. Come sul Kindle, togliere un'evidenziazione non la cancella dal file dei ritagli.

## Barra di stato

In fondo alla pagina, se la **Barra di stato** è attiva:

- a sinistra il titolo del capitolo (dall'indice) o del libro;
- a destra il **tempo rimanente** nel capitolo, la **pagina sul totale** e la **percentuale**.

Le pagine del libro intero vengono contate un capitolo alla volta mentre leggi, quando i tasti sono fermi per un attimo, e restano salvate per la volta dopo; finché il conteggio non è finito la barra mostra solo la percentuale. Il tempo rimanente si basa sulla tua velocità: Lectio misura quanto resti su una pagina, senza contare i passaggi rapidi sotto i 3 secondi e le pause oltre i 5 minuti. La stima parte da un minuto per pagina e si adatta man mano che leggi. Il tempo rimanente nella barra si spegne in Impostazioni › **Tempo rimanente**.

## Modalità notte

**Menu › Modalità notte** inverte la pagina: testo bianco su fondo nero. Sull'e-ink i tratti chiari su nero sembrano sottili e grigi, quindi Lectio allarga il testo di un pixel e schiarisce i toni intermedi; inoltre a ogni pagina fa un refresh completo per avere un nero pulito.

I tasti del lettore sono riassunti in [Tasti](/progetti/lectio/docs/tasti/).
