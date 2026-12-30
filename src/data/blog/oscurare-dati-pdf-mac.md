---
title: "Oscurare un PDF su Mac: perché il rettangolo nero non basta"
description: Un rettangolo nero sopra un nome lo nasconde alla vista, ma spesso il testo resta nel file e si legge con un copia e incolla. Come togliere davvero i dati da un PDF sul Mac, cosa si dimentica quasi sempre e come controllare prima di inviarlo.
seoDescription: "Come oscurare davvero nomi, IBAN e firme in un PDF sul Mac, perché il rettangolo nero lascia leggibile il testo e come controllare il file prima di inviarlo."
pubDatetime: 2026-12-30T09:00:00Z
related:
  - modificare-testo-pdf-mac
  - togliere-posizione-gps-foto-iphone-mac
  - aprire-rar-protetto-mac
relatedProjects:
  - nabu
sources:
  - title: "Provvedimento del 7 ottobre 2026 [10312587]"
    publisher: "Garante per la protezione dei dati personali"
    url: "https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/10312587"
  - title: "Story Beyond the Eye: Glyph Positions Break PDF Text Redaction"
    publisher: "Proceedings on Privacy Enhancing Technologies"
    url: "https://petsymposium.org/popets/2023/popets-2023-0069.pdf"
  - title: "Annotate a PDF in Preview on Mac"
    publisher: "Apple"
    url: "https://support.apple.com/guide/preview/annotate-a-pdf-prvw11580/mac"
  - title: "How effective and safe is Preview's redaction tool?"
    publisher: "The Eclectic Light Company"
    url: "https://eclecticlight.co/2020/12/11/how-effective-and-safe-is-previews-redaction-tool/"
tags:
  - macos
  - privacy
  - productivity
draft: false
---

Il padrone di casa chiede una busta paga, il condominio vuole pubblicare un verbale, un collega ha bisogno di un contratto senza gli importi. Il documento va condiviso, alcuni dati no. La soluzione che viene in mente è disegnare un rettangolo nero sopra il nome o l'IBAN: a schermo sembra sparito, ma chi riceve il file può spesso recuperarlo in pochi secondi. Oscurare davvero è altrettanto rapido, a patto di usare lo strumento giusto e di fare un controllo alla fine.

<figure>
  <img
    src="https://images.unsplash.com/photo-1583521214690-73421a1829a9?w=1200&q=80"
    alt="Alte pile di fascicoli e documenti cartacei in un ufficio, sotto le luci al neon"
    width="1200"
    height="800"
  />
  <figcaption class="text-center">
    Sulla carta un pennarello copre la pagina. In un PDF può restare tutto quello che c'è sotto.
  </figcaption>
</figure>

## Cosa succede sotto il rettangolo

Un PDF è un elenco di istruzioni: scrivi queste lettere qui, disegna questa linea là. Un rettangolo nero è solo un'istruzione in più, eseguita dopo le altre. Il testo sotto resta al suo posto, e quindi si può selezionare, copiare, trovare con la ricerca. Lo stesso vale per l'evidenziatore nero, per una casella di testo bianca e per il testo nero su sfondo nero preparato in Word e poi esportato in PDF.

È un errore che fanno anche i professionisti. Il 7 ottobre 2026 il Garante per la protezione dei dati personali ha dichiarato illecita la pubblicazione su una rivista online di una sentenza della Cassazione in materia di famiglia: il PDF era «solo apparentemente» anonimizzato, con barre bianche o nere sui nomi delle parti. Copiando il testo e incollandolo in Word i nomi ricomparivano, e li trovava anche la ricerca. Il Garante ha ordinato di togliere i link alla sentenza entro dieci giorni.

## Come oscurare davvero sul Mac

1. **Lavora su una copia.** L'oscuramento non si annulla dopo il salvataggio. Duplica il file nel Finder e tieni l'originale da parte.
2. **Usa il comando Oscura, non le forme.** In Anteprima è nel menu **Strumenti**: selezioni il testo e viene coperto da una barra. A differenza di un rettangolo, il contenuto viene eliminato, ma solo **quando chiudi il documento**. Fino a quel momento puoi ancora cambiare idea, quindi non inviare il file prima di averlo chiuso.
3. **Cerca tutte le ripetizioni.** Lo stesso nome può comparire nell'intestazione, nel piè di pagina, in una tabella e nella firma. Cercalo con <kbd>⌘</kbd> <kbd>F</kbd>, anche nella forma cognome e nome, e segnati le pagine. Apple avverte inoltre che le voci del sommario collegate a un testo oscurato non vengono rimosse.
4. **Per i documenti lunghi, scegli un editor con la ricerca.** In Adobe Acrobat lo strumento per oscurare è riservato ai piani a pagamento superiori, a partire da Pro. [Nabu](/progetti/nabu/), gratuita sull'App Store, ha **Trova e oscura**, che segna in un colpo solo parole, indirizzi email, numeri di telefono, IBAN e codici fiscali; poi controlli i risultati e li applichi. I passaggi sono nella guida a [Oscurare e proteggere](/progetti/nabu/docs/oscurare-e-proteggere/).

## Quello che si dimentica

Il testo sulla pagina è solo una parte del file. Prima di condividerlo, pensa anche a questi punti.

- **Le proprietà del documento.** Autore, titolo e parole chiave possono contenere proprio il nome che hai tolto dalla pagina. Lo stesso vale per il nome del file.
- **Commenti, allegati e livelli.** Una nota a margine o un livello nascosto viaggiano con il PDF. In Acrobat Pro e in Nabu c'è un comando che elenca le informazioni nascoste e le elimina.
- **Il testo fuori dal bordo.** Una pagina ritagliata può conservare ciò che non si vede. In una prova del 2020 su Anteprima, il sito The Eclectic Light Company ha trovato ancora nel file del testo che usciva dal margine: la prova è vecchia, ma il controllo resta utile.
- **Le scansioni.** Sono immagini, a cui a volte si aggiunge un testo invisibile che serve alla ricerca. Vanno tolti entrambi: i pixel e il testo riconosciuto.

## Quando anche la barra dice qualcosa

Togliere il testo risolve il caso più comune, non tutti. Uno studio dell'Università dell'Illinois pubblicato nel 2023 ha esaminato undici strumenti per oscurare i PDF. Due lasciavano il testo nel file. Gli altri lo toglievano, ma la larghezza della barra e la posizione esatta delle lettere vicine restringevano molto l'elenco dei nomi possibili.

Per una busta paga da mandare al proprietario di casa è un rischio remoto. Per un documento pubblico, dove conta che una persona non sia riconoscibile, gli autori consigliano di oscurare tutta la riga e non solo il nome. Se hai ancora il documento originale, la strada più sicura è un'altra: sostituisci il nome con «OMISSIS» in Word o in Pages, e poi esporta un PDF nuovo.

Conta anche il resto del testo. Un indirizzo, un ruolo o una data possono bastare a riconoscere qualcuno, anche se il nome non c'è più.

> **Suggerimento:** chiudi il PDF, riaprilo e fai tre prove. Cerca il dato con <kbd>⌘</kbd> <kbd>F</kbd>. Seleziona tutto con <kbd>⌘</kbd> <kbd>A</kbd>, copia e incolla in una nota, poi cerca anche lì. Infine guarda le proprietà del documento. Se il dato ricompare in una delle tre, il file non è pronto.

## Prima di premere Invia

La regola è semplice: coprire è una questione di aspetto, oscurare riguarda il contenuto del file. Evita anche i siti che promettono di farlo nel browser, perché per togliere un dato riservato di solito devi prima consegnare loro il documento intero. E se il problema non è un dato da nascondere ma uno da correggere, la strada è diversa: ne parla l'articolo su [come modificare il testo di un PDF su Mac](/posts/modificare-testo-pdf-mac/).

I documenti che condividiamo in formato digitale continueranno ad aumentare, e una volta inviati non si richiamano indietro. Un minuto di controllo prima dell'invio costa meno di qualunque rimedio dopo.
