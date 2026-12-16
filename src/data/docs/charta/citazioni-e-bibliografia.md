---
title: "Citazioni e bibliografia"
description: "Citare le fonti in Charta con [@chiave] e un file BibTeX o CSL JSON: citazioni autore-data e bibliografia in anteprima, PDF, EPUB e Word."
project: "charta"
order: 5
section: "Scrittura"
---

Da Charta 1.3 puoi citare le fonti come in Pandoc: scrivi la chiave di una voce della bibliografia e Charta, nell'anteprima e nei file esportati, mette al suo posto autore e anno e aggiunge in fondo l'elenco delle fonti citate.

## La bibliografia

La bibliografia è un file che tieni tu, esportato da un gestore di riferimenti (Zotero, BibDesk, JabRef…) o scritto a mano:

- **BibTeX** (`.bib`);
- **CSL JSON** (`.json`).

Il documento la indica nel front matter con la chiave `bibliography:`:

```markdown
---
bibliography: fonti.bib
---
```

Il percorso può essere relativo alla cartella del documento oppure, in una cartella aperta come progetto, alla cartella principale del progetto; vanno bene anche un percorso assoluto o uno che comincia con `~`. Se `bibliography:` elenca più file, Charta usa il primo. Quando il file cambia, Charta lo rilegge da solo.

## Scrivere una citazione

| Si scrive | Diventa |
|---|---|
| `[@rossi2020]` | (Rossi 2020) |
| `[@rossi2020, p. 12]` | (Rossi 2020, p. 12) |
| `[vedi @rossi2020, cap. 3]` | (vedi Rossi 2020, cap. 3) |
| `[@rossi2020; @bianchi2019]` | (Rossi 2020; Bianchi 2019) |
| `[-@rossi2020]` | (2020): solo l'anno, quando l'autore è già nella frase |

Il testo prima della chiave (`vedi`) resta davanti all'autore; quello dopo la virgola (`p. 12`) va dopo l'anno. Con due autori Charta scrive «Rossi & Bianchi», con tre o più «Rossi et al.». Una chiave che non c'è nella bibliografia resta scritta con un punto di domanda, così la trovi subito.

Le parentesi quadre seguite da `(`, `[` o `:` sono un link o un riferimento, non una citazione.

Mentre scrivi, dopo `[@` (o dopo `; @` dentro una citazione) Charta propone le chiavi della bibliografia, come fa con i collegamenti `[[nota]]`. Nel testo le citazioni hanno un colore loro, nel WYSIWYG e nell'editor di codice.

## Dove compaiono

Con la bibliografia, la citazione in stile autore-data e l'elenco delle fonti compaiono in:

- l'anteprima;
- l'esportazione in HTML, PDF, Word (DOCX) ed EPUB e la stampa;
- le [presentazioni](/progetti/charta/docs/presentazioni), nell'ultima diapositiva.

Senza una bibliografia (o se il file non si legge) la citazione resta scritta così com'è.

L'elenco delle fonti contiene solo le voci citate, in ordine di autore e anno, ed è intitolato «Bibliografia» (nell'interfaccia inglese «Bibliography»). Per un altro titolo usa `reference-section-title` nel front matter:

```markdown
---
bibliography: fonti.bib
reference-section-title: Fonti
---
```

Il file Markdown non cambia: un altro editor, o Pandoc, legge le stesse citazioni.
