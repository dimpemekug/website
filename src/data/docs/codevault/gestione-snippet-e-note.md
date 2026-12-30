---
title: "Snippet, note ed editor"
description: "Snippet con più blocchi di codice, evidenziazione della sintassi, segnaposto, file, cronologia versioni, categorie, tag e ricerca con filtri in CodeVault."
project: "codevault"
order: 2
section: "Funzionalità"
---

## Tipi di elemento

CodeVault gestisce due tipi di contenuto:

1. **Snippet**: codice sorgente associato a un linguaggio, con titolo, descrizione, evidenziazione della sintassi e numeri di riga. Uno snippet può contenere **più blocchi di codice**, ciascuno con il proprio titolo (per esempio "Modello", "Vista" e "Test" nello stesso snippet).
2. **Note**: testi in formato **testo semplice (.txt)** o **Markdown (.md)**, adatti a documentazione, checklist, procedure e appunti di studio. Le note Markdown si leggono impaginate, con il pulsante `</>` per passare al testo sorgente, e si possono **esportare in PDF**: tutto è spiegato in [Note Markdown e collegamenti](/progetti/codevault/docs/note-markdown-e-collegamenti).

---

## Editor e linguaggi supportati

L'editor di CodeVault offre:
- **Evidenziazione della sintassi** con sei temi: Default, Monokai, GitHub, Dracula, Solarized e Xcode.
- **Numeri di riga** e **A capo automatico** per le righe lunghe, con i numeri che restano allineati; si attivano o disattivano in **Impostazioni › Editor**.
- **Larghezza tabulazione** di 2 o 4 spazi, nelle stesse impostazioni.
- **Parentesi** `{`, `(` e `[` che si chiudono da sole su iPhone e iPad.
- **Pulsante Copia** nell'intestazione di ogni blocco, che copia solo quel codice.
- **Dimensione del carattere** regolabile da 11 a 28 punti.
- **Riconoscimento del linguaggio**: mentre scrivi o incolli il codice di uno snippet nuovo, l'app prova a dedurre il linguaggio; se lo scegli tu a mano, la tua scelta resta.
- **Incolla dagli appunti** (iPhone e iPad): aprendo l'editor per uno snippet nuovo, se negli appunti c'è del testo l'app propone di incollarlo nel campo del codice (si disattiva con **Suggerisci incolla dagli appunti** in **Impostazioni › Editor**).

### Linguaggi disponibili
- **Apple**: Swift, SwiftUI, Objective-C, AppleScript
- **Mobile e JVM**: Kotlin, Java, Scala, Dart
- **Web**: JavaScript, TypeScript, PHP, HTML, CSS, GraphQL
- **Linguaggi generali**: C, C++, C#, Python, Go, Rust, Ruby, Lua, R
- **Shell e automazione**: Bash/Shell, PowerShell, Dockerfile
- **Dati e testo**: SQL, JSON, YAML, XML, TOML, Markdown

Sono 32; c'è inoltre **Testo semplice** per tutto ciò che non rientra nell'elenco.

---

## Segnaposto

Scrivi `<#nome#>` dove il codice cambia ogni volta, per esempio `ssh <#utente#>@<#host#>`. Quando copi, l'app chiede i valori, mostra l'anteprima e copia il codice compilato.

- `<#porta=22#>` propone un valore.
- Lo stesso nome usato più volte si compila una volta sola.
- Un campo lasciato vuoto resta segnaposto nel codice copiato.
- **Copia senza compilare** copia il codice così com'è.

---

## Importare ed esportare file

- **Importa file…**, nel menu **+** (su Mac anche <kbd>⌘</kbd> <kbd>O</kbd>), crea uno snippet da ogni file di codice, con il linguaggio preso dall'estensione. Puoi sceglierne più di uno e, su Mac e iPad, trascinarli nella finestra. Ogni file può arrivare a 700 KB.
- Dalla sezione **Note** i file `.md` e `.txt` diventano note.
- **Esporta come file…**, nel dettaglio di uno snippet, salva il codice con l'estensione giusta, per esempio `backup.sh`. Con più blocchi scegli quale, o **Tutti i blocchi in un file**.
- **Condividi come immagine…** crea un'immagine PNG del codice con i colori del tema dell'editor. Puoi scegliere lo sfondo scuro, il titolo e i numeri di riga; il codice molto lungo si ferma a 150 righe.

---

## Cronologia versioni

Ogni volta che salvi una modifica a uno snippet o a una nota, la versione di prima resta in **Cronologia versioni**, tra i comandi del dettaglio. Apri una versione per vedere cosa è cambiato rispetto a quella attuale, riga per riga, e tocca **Ripristina** per tornarci: anche la versione che sostituisci resta nella cronologia. Si tengono le ultime 20 versioni di ogni elemento.

Se l'app si chiude mentre scrivi, alla riapertura dell'editor CodeVault propone di recuperare il testo.

---

## Organizzazione: categorie, tag ed elementi fissati

- **Categorie**: ogni snippet o nota appartiene a una categoria personalizzata (per progetto, cliente o tecnologia). La sezione Categorie raccoglie gli elementi di ciascuna.
- **Tag**: assegna una o più etichette colorate a ogni elemento per creare raggruppamenti trasversali (es. `network`, `api`, `auth`).
- **Elementi fissati**: fissa in alto gli snippet e le note che usi più spesso.
- **Ordinamento e raggruppamento**: ordina le liste per data di modifica, data di creazione, titolo o linguaggio, e raggruppale per linguaggio o per categoria.
- **Home**: mostra gli snippet e le note recenti e le categorie; nello stile Vetro anche gli elementi fissati. Il pulsante in alto a destra sceglie come mostrare gli snippet recenti: **una riga di codice**, **elenco compatto** o una terza vista propria di ogni stile (*Elenco file* nel Terminale, *Indice* numerato nel Tipografico, *Riquadri* nel Vetro). La scelta vale per tutti gli stili.

---

## Ricerca con filtri

La ricerca guarda titoli, descrizioni, codice, testo delle note, categorie e tag. Puoi restringerla con questi filtri, anche insieme:

| Filtro | Esempio | Trova |
| :--- | :--- | :--- |
| `lang:` | `lang:swift` | gli snippet in un linguaggio |
| `tag:` | `tag:cache` | gli elementi con un tag |
| `cat:` | `cat:backend` | gli elementi di una categoria |
| `format:` | `format:markdown` | le note in un formato |

Per esempio `actor lang:swift tag:cache` cerca la parola *actor* negli snippet Swift con il tag *cache*.

### Ricerche salvate

Il pulsante segnalibro (**Salva ricerca**) conserva la ricerca con un nome a scelta. La ritrovi in cima a **Cerca** e nella barra laterale di Mac e iPad, su tutti i tuoi dispositivi. Puoi tenerne fino a 50, rinominarle ed eliminarle.

Con un clic destro (Mac) o una pressione prolungata (iPhone e iPad) su un elemento puoi fissarlo, duplicarlo, copiarlo, condividerlo o eliminarlo.
