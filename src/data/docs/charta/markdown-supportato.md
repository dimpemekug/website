---
title: "Markdown supportato"
description: "La sintassi che Charta riconosce: CommonMark e GitHub, formule LaTeX, diagrammi Mermaid, note collegate e incorporate, citazioni, front matter e sommario."
project: "charta"
order: 3
section: "Scrittura"
---

Charta legge CommonMark e le estensioni di GitHub (GFM), più alcune estensioni comuni negli editor di note. Tutto resta testo: un altro editor Markdown legge lo stesso file.

## Di base

| Elemento | Si scrive |
|---|---|
| Titoli | da `# Titolo` a `###### Titolo` |
| Grassetto · corsivo | `**grassetto**` · `*corsivo*` |
| Barrato | `~~barrato~~` |
| Evidenziato | `==evidenziato==` |
| Codice in linea | `` `codice` `` |
| Link · immagine | `[testo](https://…)` · `![descrizione](immagine.png)` |
| Indirizzi nudi | `https://esempio.it` diventa un link |
| Elenchi | `- voce`, `1. voce` |
| Voci da spuntare | `- [ ] da fare`, `- [x] fatto` |
| Citazione | `> testo` |
| Separatore | `---` |
| Tag | `#idea`, `#progetto/charta` (vedi [Tag, comandi e sezioni ripiegate](/progetti/charta/docs/tag-comandi-e-sezioni-ripiegate)) |
| Citazione di una fonte | `[@rossi2020, p. 12]` (vedi [Citazioni e bibliografia](/progetti/charta/docs/citazioni-e-bibliografia)) |

## Tabelle

Le tabelle di GitHub, con l'allineamento delle colonne nella riga dei trattini (`:---`, `:---:`, `---:`). Nel WYSIWYG la tabella si vede disegnata; quando il cursore ci entra torna testo. **Formatta tabella** allinea le colonne anche nel testo. Comandi e tasti in [Formato, tabelle e scrittura](/progetti/charta/docs/formato-tabelle-e-scrittura).

## Blocchi di codice

Tre apici inversi e il nome del linguaggio:

````markdown
```python
print("ciao")
```
````

I colori valgono per una trentina di linguaggi, tra cui Swift, Kotlin, Java, JavaScript e TypeScript, JSON, Python, Ruby, Go, Rust, C, C++, Objective-C, C#, PHP, shell, SQL, YAML, TOML, HTML e XML, CSS, diff, Lua, Dart, Scala, R, LaTeX, Dockerfile, Makefile, PowerShell e GraphQL. Il linguaggio si cambia anche dal menu del blocco nella barra di stato.

## Formule

Formule LaTeX disegnate con KaTeX, incluso nell'app (niente rete):

- nel testo: `$E = mc^2$`;
- a parte, su più righe:

```markdown
$$
\int_0^1 x^2 \, dx = \frac{1}{3}
$$
```

Un `$` seguito da uno spazio non apre una formula, così i prezzi come «5 $ e 10 $» restano testo.

## Diagrammi Mermaid

Un blocco di codice con il linguaggio `mermaid` diventa un diagramma (flussi, sequenze, grafici e gli altri tipi di Mermaid):

````markdown
```mermaid
flowchart LR
  Pannello --> Batteria --> Stazione
```
````

Mermaid è incluso nell'app e funziona senza rete. Nel tema scuro i diagrammi si ridisegnano con i colori scuri.

## Collegamenti tra le note

Nelle cartelle: `[[Nome della nota]]` collega un'altra nota della cartella, senza estensione. Si può puntare a un titolo con `[[Nota#Titolo]]` e mostrare un altro testo con `[[Nota|testo]]`, anche insieme: `[[Nota#Titolo|testo]]`. Vedi [Cartelle e note collegate](/progetti/charta/docs/cartelle-e-note-collegate).

## Note incorporate

Un `!` davanti al collegamento mostra la nota dentro il documento, invece del solo link:

- `![[Batteria]]`: tutta la nota, senza il front matter;
- `![[Batteria#Autonomia]]`: solo quella sezione.

Il collegamento deve stare da solo nel suo paragrafo. Nel WYSIWYG la nota compare in un riquadro con il suo titolo; anche l'anteprima, l'esportazione in HTML e PDF, la stampa e le [presentazioni](/progetti/charta/docs/presentazioni) la includono (in Word ed EPUB resta il nome della nota). Il testo si legge dalla nota ogni volta, quindi segue le sue modifiche; nel file resta il collegamento, che un altro editor mostra come tale. Una nota incorporata può incorporarne altre, fino a tre livelli, così due note che si incorporano a vicenda non vanno avanti all'infinito.

Nelle cartelle la nota si cerca come per i collegamenti; in un documento aperto da solo, accanto al file. Le note incorporate contano come collegamenti: compaiono nei collegamenti in entrata e si aggiornano quando rinomini la nota.

Con il nome di un'immagine (png, jpg, gif, webp, heic, svg…) `![[foto.png]]` mostra l'immagine, e `![[foto.png|300]]` la mostra con una larghezza di 300.

## Note a piè di pagina

```markdown
Una frase con una nota.[^1]

[^1]: Il testo della nota.
```

L'anteprima mette le note in fondo, con i link di andata e ritorno.

## Citazioni speciali

Le citazioni di GitHub con un tipo: `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]` e `> [!CAUTION]`. Il tipo fa da titolo e la barra a sinistra prende il suo colore, sia nel WYSIWYG sia nell'anteprima.

```markdown
> [!TIP]
> Il gateway tiene gli ultimi 500 pacchetti.
```

## Front matter

Un blocco YAML all'inizio del file, tra due righe `---`. Charta lo mostra in grigio e lo lascia com'è; nella scheda **Proprietà** della barra laterale le sue voci diventano campi da compilare (vedi [Proprietà e tabella delle proprietà](/progetti/charta/docs/proprieta-e-tabella-delle-proprieta)). Charta legge alcune chiavi:

- l'obiettivo di parole: `goal:`, anche `obiettivo:` o `word-goal:`;
- `tags:`, i tag della nota;
- `bibliography:` e `reference-section-title:`, per le [citazioni](/progetti/charta/docs/citazioni-e-bibliografia);
- `lang:`, la lingua del [controllo dello stile](/progetti/charta/docs/controllo-dello-stile-e-testo-incollato) e, con `title` e `author`, dell'esportazione in Word ed EPUB (vedi [Esportazione e stampa](/progetti/charta/docs/esportazione-e-stampa)).

```markdown
---
title: Stazione meteo
goal: 1500
---
```

## Sommario

Un paragrafo con solo `[TOC]` diventa, nell'anteprima e nelle esportazioni, l'elenco dei titoli del documento con i link.
