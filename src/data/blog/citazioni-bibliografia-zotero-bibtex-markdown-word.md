---
title: "Citazioni e bibliografia da Zotero: BibTeX in Markdown e in Word"
seoTitle: "Citazioni da Zotero con BibTeX in Markdown e Word"
description: Una tesi, un articolo o una relazione con decine di fonti non si citano a mano. Come esportare la bibliografia da Zotero o Mendeley in un file BibTeX, come citarla in Markdown con la sintassi di Pandoc e in Word, e gli errori che rovinano autori e titoli.
seoDescription: "Come esportare le fonti da Zotero o Mendeley in un file BibTeX e citarle in Markdown e in Word, con le chiavi che non cambiano e i nomi degli autori giusti."
pubDatetime: 2026-12-16T08:00:00Z
related:
  - equazioni-latex-word-mac-iphone
  - note-markdown-collegate-mac-iphone
  - local-first-app-offline-sincronizzazione-2026
relatedProjects:
  - charta
  - documenta
sources:
  - title: "Pandoc User's Guide"
    publisher: "Pandoc"
    url: "https://pandoc.org/MANUAL.html"
  - title: "How do I export my Zotero library?"
    publisher: "Zotero"
    url: "https://www.zotero.org/support/kb/exporting"
  - title: "Automatic export"
    publisher: "Better BibTeX for Zotero"
    url: "https://retorque.re/zotero-better-bibtex/exporting/auto/"
  - title: "Citation Keys"
    publisher: "Better BibTeX for Zotero"
    url: "https://retorque.re/zotero-better-bibtex/citing/"
  - title: "Zotero does not have permission to control Word"
    publisher: "Zotero"
    url: "https://www.zotero.org/support/kb/mac_word_permissions_missing"
tags:
  - productivity
  - macos
  - mobile
draft: false
---

Una tesi con ottanta fonti, un articolo da mandare a una rivista, una relazione che cita norme e studi: le citazioni scritte a mano reggono finché non cambia qualcosa. Il relatore chiede un altro stile, una fonte va tolta, un anno era sbagliato, e la bibliografia in fondo non corrisponde più al testo. La soluzione è tenere le fonti in un gestore di riferimenti e farle arrivare nel documento da un file. Il formato più diffuso per farlo è BibTeX, e lo leggono sia gli [strumenti per il Markdown](/posts/note-markdown-collegate-mac-iphone/) sia alcuni elaboratori di testi.

<figure>
  <img
    src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=80"
    alt="Scaffali di una biblioteca pieni di libri, visti dal corridoio tra le file"
    width="1200"
    height="1109"
  />
  <figcaption class="text-center">
    Le fonti vanno raccolte una volta sola: dal gestore di riferimenti passano a ogni documento.
  </figcaption>
</figure>

## Cos'è un file BibTeX

Un file `.bib` è un semplice file di testo con una voce per ogni fonte. Ogni voce ha un tipo (articolo, libro, capitolo…), una **chiave** che la identifica e i campi con i dati:

```bibtex
@article{rossi2020,
  author  = {Rossi, Maria and Bianchi, Luca},
  title   = {Effetti del {DNA} ambientale sulle specie alpine},
  journal = {Rivista di Ecologia},
  year    = {2020},
  pages   = {12--28},
  doi     = {10.1234/re.2020.12}
}
```

Nel documento non si scrivono autore e anno, ma la chiave: `rossi2020`. È il programma che, al momento di mostrare o esportare il testo, mette al suo posto la citazione nello stile scelto e costruisce la bibliografia con le sole fonti citate. Nato con [LaTeX](/posts/equazioni-latex-word-mac-iphone/), il formato è diventato una specie di lingua comune tra gestori di riferimenti, editor e convertitori.

Esiste anche **CSL JSON**, lo stesso contenuto in formato JSON, pensato per gli strumenti che usano gli stili CSL (Citation Style Language). Alcuni editor Markdown lo preferiscono perché si legge più in fretta; BibTeX resta il più compatibile, per esempio con LaTeX e Overleaf.

## Esportare la bibliografia

1. **Zotero.** Con un clic destro su La mia libreria, o su una collezione, scegli l'esportazione e il formato BibTeX (o CSL JSON). Ottieni un file `.bib` da mettere accanto al documento. Il limite è che il file è una fotografia: se aggiungi una fonte, devi esportare di nuovo.
2. **Zotero con Better BibTeX.** È un'estensione gratuita molto usata da chi scrive con LaTeX o Markdown. Fa due cose utili: tiene **aggiornato da solo** il file esportato a ogni modifica della libreria, e genera **chiavi stabili**, che puoi anche fissare perché non cambino più. Con l'esportazione normale di Zotero, invece, le chiavi si calcolano a ogni esportazione e possono cambiare.
3. **Mendeley.** In Mendeley Reference Manager selezioni le fonti e scegli l'esportazione in BibTeX dal menu File. Il file contiene solo i dati delle fonti, non i PDF allegati.
4. **JabRef e BibDesk.** Lavorano direttamente su un file `.bib`: in questo caso non c'è niente da esportare, il file della libreria è già quello da usare.

## Citare in Markdown: la sintassi di Pandoc

Nel Markdown la convenzione più diffusa è quella di Pandoc, il convertitore di documenti che l'ha introdotta e che molti editor hanno adottato. La bibliografia si indica nel front matter, in cima al file:

```markdown
---
bibliography: fonti.bib
---
```

e nel testo si citano le chiavi tra parentesi quadre, precedute da `@`:

| Si scrive | Per esempio diventa |
|---|---|
| `[@rossi2020]` | (Rossi e Bianchi 2020) |
| `[@rossi2020, p. 15]` | (Rossi e Bianchi 2020, p. 15) |
| `[@rossi2020; @verdi2018]` | due fonti nella stessa parentesi, separate da un punto e virgola |
| `[-@rossi2020]` | (2020), quando gli autori sono già nominati nella frase |

Con l'opzione `--citeproc`, Pandoc produce citazioni e bibliografia nello stile autore-data del Chicago Manual of Style, oppure in uno qualunque degli stili CSL: se ne trovano migliaia, da APA alle norme delle singole riviste, e si scelgono con un file `.csl`. Il vantaggio è che lo stesso file Markdown diventa un PDF, una pagina web o un documento Word senza toccare le citazioni.

Anche alcuni editor mostrano le citazioni già risolte mentre scrivi. In [Charta](/progetti/charta/), l'editor Markdown gratuito per Mac, iPhone e iPad, basta indicare la bibliografia nel front matter (BibTeX o CSL JSON): dopo `[@` propone le chiavi del file, e l'anteprima e le esportazioni in PDF, HTML, Word ed EPUB riportano le citazioni in stile autore-data con la bibliografia in fondo. Il file resta Markdown normale, che Pandoc legge allo stesso modo. I dettagli sono nella guida [Citazioni e bibliografia](/progetti/charta/docs/citazioni-e-bibliografia/).

## Citare in Word

1. **Il plugin di Zotero.** È la strada più completa: inserisce citazioni e bibliografia come campi che Zotero aggiorna quando cambi stile o fonti. Funziona con Word su Mac e Windows, LibreOffice e Google Docs, ma richiede Zotero installato sul computer su cui modifichi il documento: su iPhone e iPad non c'è. Sul Mac, se la scheda di Zotero non compare in Word, conviene controllare in Impostazioni di Sistema › Privacy e sicurezza › Automazione che Zotero possa controllare Word.
2. **Gli strumenti di Word.** Word ha un suo gestore di fonti (Riferimenti › Citazioni e bibliografia), ma non legge i file BibTeX: le fonti vanno inserite una per una, e per decine di voci non è pratico.
3. **Un elaboratore che legge il file BibTeX.** [Documenta](/progetti/documenta/), l'elaboratore di testi gratuito per Mac, iPhone e iPad, prende le fonti da un file `.bib` esportato da Zotero, Mendeley o JabRef e lo rilegge a ogni uso, così con l'esportazione automatica le fonti nuove ci sono già. Inserisce le citazioni in stile autore-anno e la bibliografia delle fonti citate, anche su iPhone e iPad. Nel file .docx citazioni e bibliografia sono testo con collegamenti: in Word un clic sulla citazione porta alla voce, ma per rifare la bibliografia dopo una modifica serve di nuovo Documenta.

## Gli errori che rovinano la bibliografia

1. **Chiavi che cambiano.** Se riesporti la libreria e le chiavi non sono più quelle, ogni citazione del testo resta senza fonte. Con Better BibTeX fissa le chiavi; senza, evita di riesportare dopo aver cambiato i dati di una fonte già citata.
2. **Maiuscole perse nei titoli.** Molti stili riscrivono i titoli in minuscolo, tranne la prima lettera: «DNA» diventa «Dna». Le parole da lasciare come sono vanno tra graffe, una per una: `{DNA}`, `{Zotero}`. Non mettere tra graffe tutto il titolo, che così non si adatta più a nessuno stile.
3. **Enti come autori.** «World Health Organization» viene letto come una persona: cognome «Organization», nome «World Health». Un ente va tra doppie graffe, `author = {{World Health Organization}}`, così resta un nome solo.
4. **Più autori scritti male.** Gli autori si separano con `and`, non con virgole o punti e virgola: `Rossi, Maria and Bianchi, Luca`. Una virgola in più trasforma due persone in una.
5. **Accenti e caratteri speciali.** I vecchi file usano i comandi di LaTeX, come ``{\`e}`` per «è». Gli strumenti moderni li capiscono quasi sempre, ma un file salvato direttamente in UTF-8 con le lettere accentate è più semplice da leggere e da correggere.

> **Suggerimento:** prima di consegnare, cerca nel documento finale i punti interrogativi e le chiavi rimaste scritte, come `@rossi2020` o `[?]`. Quasi tutti gli strumenti lasciano così le citazioni che non trovano nel file BibTeX, e un refuso in una chiave si nota solo lì.

## Cosa tenere a mente

Una bibliografia fatta bene si scrive una volta sola: le fonti stanno nel gestore di riferimenti, il file BibTeX le porta nei documenti, e lo stile si cambia alla fine senza riscrivere una citazione. Conviene impostare il flusso prima di cominciare la tesi o l'articolo, non a metà: chiavi stabili, esportazione automatica e un editor che legga il file direttamente risparmiano le ore più noiose, quelle passate a ricontrollare che ogni citazione abbia la sua voce.
