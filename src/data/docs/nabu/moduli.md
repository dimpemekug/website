---
title: "Compilare e preparare i moduli"
description: "Come compilare i moduli PDF con Nabu, aggiungere i campi a mano o con Prepara modulo, esportare e importare i dati e compilarli da un foglio di calcolo."
project: "nabu"
order: 7
section: "Moduli e firme"
---

## Compilare un modulo

Apri il PDF e fai clic in un campo: scrivi nei campi di testo, spunta le caselle, scegli dai menu a tendina e dagli elenchi. Sul Mac il tasto <kbd>⇥</kbd> passa al campo successivo; su iPhone e iPad ci sono i pulsanti ‹ › sopra la tastiera. L'ordine è quello che il modulo stesso indica per ogni pagina; i campi aggiunti in Nabu vengono dopo, per righe. Arrivato all'ultimo campo si ricomincia dal primo.

I campi obbligatori ancora vuoti vengono segnati e raccolti nel pulsante **Campi da compilare**, per trovarli in fretta. **Cancella contenuto del modulo** svuota tutti i campi.

### Calcoli e formati

Molti moduli fanno conti e mettono in forma numeri e date con piccoli script. Nabu non esegue JavaScript: riconosce le funzioni standard che usano i moduli di Acrobat e le rifà da sé.

- **Numeri**: da 0 a 10 decimali, con i separatori di migliaia e decimali del modulo (1,234.56, 1.234,56, 1'234.56 e varianti), negativi con il meno o tra parentesi, simbolo di valuta prima o dopo.
- **Percentuali**: 0,125 diventa 12,50%.
- **Date e ore** nel formato che il modulo chiede.
- **Formati americani**: CAP, telefono e numero di previdenza sociale.
- **Intervalli**: un valore fuori dal minimo e dal massimo previsti torna com'era, con l'avviso **Valore non valido**.
- **Calcoli**: somma, prodotto, media, minimo e massimo di altri campi, o una formula semplice con numeri, nomi di campo, + − * / e parentesi. I calcoli seguono l'ordine indicato nel modulo.

## Aggiungere campi a mano

Nella sezione **Modulo** della barra **Marcatura** (sul Mac anche in **Strumenti › Campi modulo**, su iPhone e iPad in **Annota › Campi modulo**) trovi cinque strumenti: **Campo di testo**, **Casella**, **Pulsante di scelta**, **Menu a tendina** ed **Elenco**. Trascina sulla pagina per creare il campo. Lo strumento **Pulsante di scelta** resta attivo: ogni clic aggiunge un'opzione alla stessa domanda.

Sul Mac, nell'inspector (<kbd>⌘</kbd> <kbd>I</kbd>), dai al campo un **Nome**; per i pulsanti di scelta indichi il **Gruppo** e il **Valore dell'opzione**, per menu ed elenchi le **Opzioni**, una per riga. Due campi con lo stesso nome hanno sempre lo stesso valore.

Solo sul Mac:

- **Evidenzia campi** colora tutti i campi della pagina, per vedere cosa resta da riempire;
- **Duplica sulle pagine** copia il campo scelto, con lo stesso nome, in tutte le altre pagine: utile per una data o una sigla che va ripetuta.

## Prepara modulo

**Prepara modulo** trasforma un modulo «piatto», fatto solo per essere stampato, in uno compilabile. Sul Mac sta nella sezione **Modulo** della barra Marcatura; su iPhone e iPad in **Annota › Campi modulo**, insieme a **Cancella contenuto del modulo**.

Nabu esamina tutte le pagine e cerca celle e riquadri chiusi, righe su cui scrivere, righe di trattini bassi («Data ____»), puntini da riempire e caselle disegnate come carattere (☐). Nelle scansioni cerca le linee nell'immagine e, se la pagina non ha testo, lo riconosce prima.

Crea campi di testo su una riga o su più righe, caselle, campi data (quando l'etichetta parla di una data, nel formato della tua lingua) e file di caselle per codici come il codice fiscale o il CAP. Il nome di ogni campo viene dall'etichetta vicina. Dove c'è già un campo non ne aggiunge un altro.

Alla fine una barra dice quanti campi ha aggiunto: **Togli tutti** li toglie, **Fine** li tiene. Basta un solo Annulla per tornare indietro. Se la pagina non ha nulla che somigli a un campo compare **Nessun campo trovato**.

## Esportare e importare i dati

I valori di un modulo si salvano in un file a parte e si rimettono in un altro modulo uguale. Sul Mac i comandi sono in **Strumenti › Campi modulo**, su iPhone e iPad nella sezione **Strumenti** del menu del titolo; compaiono quando il documento ha dei campi.

- **Esporta dati del modulo…** salva i valori in **FDF** o **XFDF**, che aprono anche altre app per PDF, in **CSV**, per Numbers ed Excel, o in **JSON**. Sul Mac il formato si sceglie con l'estensione del file, su iPhone e iPad con **Formato**.
- **Importa dati del modulo…** legge uno di questi file e mette i valori nei campi con lo stesso nome; un messaggio dice quanti campi ha compilato e quali campi del file non ci sono in questo modulo. Un solo Annulla torna indietro.

## Compilare da un foglio di calcolo

**Compila da foglio di calcolo…** fa una copia compilata del modulo per ogni riga di un file CSV (Numbers ed Excel lo esportano), con i titoli nella prima riga.

1. Scegli il file. In **Colonne e campi** ogni campo del modulo ha la sua colonna: quelle con un titolo simile al nome del campo sono già abbinate, le altre si scelgono o restano su **Non usare**.
2. In **Nomi dei file** scegli **Numerati** o una colonna che dia il nome a ogni copia.
3. Con **Appiattisci i campi** i valori diventano parte delle pagine e non si cambiano più.
4. **Compila…**: sul Mac scegli la cartella dei moduli compilati, i file con un nome già presente non vengono sovrascritti; su iPhone e iPad si salvano insieme in una cartella nuova.

## Suggerisci valori del modulo

Sui dispositivi con Apple Intelligence l'[assistente](/progetti/nabu/docs/lettura-e-assistente) aiuta a compilare: sul Mac scegli **Strumenti › Assistente › Suggerisci valori del modulo**, su iPhone e iPad apri **Strumenti › Assistente** nel menu del titolo. Nella sezione **Compila il modulo** scrivi i dati da usare (nome, indirizzo, date, numeri…) e scegli **Suggerisci valori**.

Ogni proposta ha un interruttore: tieni quelle giuste e confermale con il pulsante che compila i campi scelti. Le proposte vuote, uguali al valore attuale o non valide per il campo (un'opzione che il menu non ha, una casella senza un sì o un no chiaro) vengono scartate. Tutto avviene sul dispositivo e i dati che scrivi non vengono salvati.
