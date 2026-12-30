---
title: "Come modificare il testo di un PDF su Mac"
description: Correggere una data, un nome o un importo in un PDF sembra banale, ma Anteprima non lo permette e molti programmi si limitano a coprire il testo vecchio. Perché succede, quali strade ci sono sul Mac e come riconoscere una modifica fatta bene.
seoDescription: "Perché Anteprima non modifica il testo dei PDF, quali strade ci sono sul Mac e come capire se il testo vecchio è stato tolto davvero o solo coperto."
pubDatetime: 2026-12-11T08:00:00Z
related:
  - convertire-heic-jpeg-mac-iphone
  - togliere-posizione-gps-foto-iphone-mac
  - oscurare-dati-pdf-mac
relatedProjects:
  - nabu
sources:
  - title: "Annotate a PDF in Preview on Mac"
    publisher: "Apple"
    url: "https://support.apple.com/guide/preview/annotate-a-pdf-prvw11580/mac"
  - title: "Edit a PDF"
    publisher: "Microsoft"
    url: "https://support.microsoft.com/en-us/word/training/edit-a-pdf"
  - title: "How a Simple Copy/Paste Revealed Explosive New Detail in Manafort's Case"
    publisher: "Vice (Motherboard)"
    url: "https://www.vice.com/en/article/paul-manafort-russia-case-redaction-fail/"
tags:
  - macos
  - productivity
  - privacy
draft: false
---

Nel curriculum c'è un numero di telefono vecchio, nel preventivo una data sbagliata, nel contratto un refuso nel nome. Il file è un PDF, l'originale in Word non c'è più, e la correzione è di tre caratteri. Sul Mac la prima cosa che si prova è aprirlo in Anteprima, che però non lascia cambiare il testo già scritto. Capire perché aiuta a scegliere lo strumento giusto, e soprattutto a evitare una correzione che sembra fatta ma lascia il testo vecchio nel file.

<figure>
  <img
    src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&q=80"
    alt="Una cartellina con un foglio intitolato My Resume su un tavolo di marmo, accanto a una penna e a un portatile aperto"
    width="1200"
    height="800"
  />
  <figcaption class="text-center">
    Curricula, preventivi e contratti girano in PDF, e prima o poi qualcosa va corretto.
  </figcaption>
</figure>

## Perché un PDF non si modifica come un documento di testo

Un PDF non contiene paragrafi da riscrivere, ma istruzioni di disegno: scrivi questi caratteri, con questo carattere tipografico, a queste coordinate. Una riga può essere spezzata in molti pezzi, ognuno posizionato a sé, e il programma che ha creato il file non lascia scritto dove finisce un paragrafo e comincia il successivo.

C'è poi la questione dei caratteri. Per tenere i file leggeri, quasi sempre il PDF contiene solo le lettere che usa davvero: se nel documento non c'è mai una «Z» maiuscola, quella lettera nel file non esiste. Per questo una correzione può uscire in un carattere diverso, o con lettere mancanti.

Modificare il testo, quindi, vuol dire ricostruire le righe e i paragrafi, togliere le istruzioni vecchie, scrivere quelle nuove con un carattere adatto e spostare il resto della riga. È un lavoro che solo alcuni programmi fanno davvero.

## Le strade sul Mac

1. **Anteprima.** Apple lo dice nella guida: con Anteprima il testo di un PDF non si modifica. Con gli strumenti di annotazione puoi però aggiungere una casella di testo sopra la pagina, e coprire il testo vecchio con un rettangolo bianco. Per un appunto va bene; per una correzione è un ripiego, per il motivo spiegato più avanti.
2. **Convertire in Word e tornare in PDF.** Alcune versioni di Word aprono un PDF e lo trasformano in un documento modificabile. Funziona per i testi semplici; con colonne, tabelle e caratteri particolari l'impaginazione spesso cambia, e va ricontrollata pagina per pagina. Le scansioni, che sono solo immagini, non diventano testo senza un riconoscimento del testo.
3. **Un editor PDF.** Adobe Acrobat, nelle versioni Standard e Pro in abbonamento, modifica il testo direttamente sulla pagina. Ci sono anche app per Mac che lo fanno senza abbonamento, come [Nabu](/progetti/nabu/), gratuita sull'App Store: con **Modifica testo** fai clic sul paragrafo, lo correggi e Nabu toglie il testo vecchio dalle istruzioni della pagina, scrivendo quello nuovo al suo posto con il carattere del documento. Se nel file mancano delle lettere, prende la parte che serve di un carattere installato sul Mac. I passaggi sono nella guida a [Modificare il testo](/progetti/nabu/docs/modificare-il-testo/).
4. **Trova e sostituisci.** Quando lo stesso errore si ripete, un nome o un importo, alcuni editor sostituiscono tutte le occorrenze in un colpo solo, adattando la riga. È più rapido e riduce il rischio di dimenticarne una.

## Coprire non è correggere

Molti strumenti, quando non sanno riscrivere il testo, lo nascondono: ci mettono sopra un riquadro bianco e scrivono il testo nuovo in una casella. A vederlo il risultato è uguale, ma il testo vecchio è ancora nel file. Chi riceve il PDF può selezionarlo, copiarlo, trovarlo con la ricerca o spostare il riquadro.

Non è un problema teorico. Nel gennaio 2019 gli avvocati di Paul Manafort depositarono in tribunale un documento con alcune parti coperte da barre nere: bastava selezionare il testo sotto le barre, copiarlo e incollarlo altrove per leggerlo. La notizia fece il giro dei giornali, e da allora è un esempio classico nei corsi sull'oscuramento dei documenti.

Per un numero di telefono vecchio il danno è piccolo; per un importo, un nome o un dato personale può non esserlo. Se il motivo della modifica è togliere un'informazione, serve uno [strumento di oscuramento vero](/posts/oscurare-dati-pdf-mac/), che cancelli il testo dalla pagina e non solo dalla vista.

> **Suggerimento:** dopo una correzione, cerca nel PDF il testo vecchio con <kbd>⌘</kbd> <kbd>F</kbd>, oppure seleziona la zona corretta e incollala in una nota. Se ricompare la versione precedente, il testo è stato coperto, non sostituito.

## Attenzione ai siti online

Cercando «modificare PDF gratis» si trovano molti siti che lo fanno nel browser. Per farlo devono ricevere il file: contratti, buste paga, documenti d'identità, curricula con indirizzo e telefono. Anche quando promettono di cancellarlo dopo poco, il documento è passato da un server che non conosci. Sul Mac la stessa correzione si fa senza che il file esca dal computer.

## Cosa tenere a mente

Il PDF è fatto per arrivare uguale a chiunque lo apra, non per essere riscritto, e per questo correggerlo richiede più lavoro di quanto sembri. Per una modifica occasionale può bastare convertirlo e rifarlo; quando succede spesso conviene un editor che cambi davvero il testo sulla pagina. In tutti e due i casi vale lo stesso controllo finale: cercare il testo vecchio e assicurarsi che non ci sia più.
