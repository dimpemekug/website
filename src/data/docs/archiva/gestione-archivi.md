---
title: "Esplorazione ed estrazione selettiva"
description: "Navigazione ad albero, anteprima, vista compatta, ispezione di app e pacchetti (BundleInspector) ed estrazione con il trascinamento in Archiva."
project: "archiva"
order: 3
section: "Guide d'uso"
---

## Aprire un archivio

Un archivio si apre con **Apri archivio…** (<kbd>⌘</kbd> <kbd>O</kbd>), con un doppio clic nel Finder o trascinandolo sulla finestra di benvenuto o sull'icona nel Dock. In fondo alla finestra di benvenuto, sotto **Aperti di recente**, ci sono gli ultimi tre archivi aperti, che si riaprono con un clic; con il clic destro li mostri nel Finder o li togli dall'elenco (**Rimuovi dai recenti**). Quando gli archivi recenti sono più di tre, il pulsante **Recenti** nella barra li elenca tutti.

## Esplorare senza estrarre

Con Archiva non serve decomprimere un archivio enorme per arrivare a un singolo documento:

- **Cartelle espandibili**: apri e chiudi le cartelle con il triangolo o con i tasti <kbd>→</kbd> / <kbd>←</kbd>. Con <kbd>⌥</kbd>-clic sul triangolo espandi o comprimi l'intero ramo.
- **Espandi o comprimi tutto**: <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>→</kbd> e <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>←</kbd> mostrano o richiudono tutta la struttura.
- **Ordinamento**: per nome, dimensione, data di modifica o tipo, in ordine crescente o decrescente; le cartelle restano in cima (si può cambiare nelle Impostazioni).
- **Ricerca**: il campo di ricerca (<kbd>⌘</kbd> <kbd>F</kbd>) filtra all'istante anche decine di migliaia di voci; nei risultati la parte del nome che coincide è evidenziata.
- **Navigazione**: Indietro (<kbd>⌘</kbd> <kbd>[</kbd>), Avanti (<kbd>⌘</kbd> <kbd>]</kbd>), Cartella superiore (<kbd>⌘</kbd> <kbd>↑</kbd>) e Inizio dell'archivio (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>H</kbd>); dal menu **Vai** puoi anche mostrare solo gli elementi protetti da password.

## Anteprima

Selezionando un file, il pannello informazioni ne mostra l'anteprima:
- immagini, documenti PDF, testi e codice sorgente vengono letti direttamente in memoria (con libarchive o con `7zz e -so`), senza scrivere file temporanei su disco;
- gli altri tipi (documenti, video, audio, font) passano da Quick Look, che apre solo file veri: Archiva ne scrive una copia in una cartella temporanea privata e la cancella quando l'anteprima non serve più.

Premendo <kbd>Spazio</kbd> o <kbd>⌘</kbd> <kbd>Y</kbd> si apre il pannello di Quick Look di macOS, sempre su una copia temporanea. Il limite di dimensione per immagini e PDF si regola nelle Impostazioni (da 10 a 250 MB); le immagini oltre i 250 milioni di pixel non vengono mostrate.

## Pannello informazioni

Sotto il nome dell'elemento selezionato, il pannello informazioni (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>I</kbd>) ha tre pulsanti:

- **Estrai…**: estrae l'elemento in una cartella, come **Estrai selezione…**;
- **Anteprima** apre Quick Look sul file; per una cartella al suo posto c'è **Apri**, che ne mostra il contenuto;
- **Copia percorso** (l'icona del link) copia il percorso dell'elemento dentro l'archivio.

Quando il pannello è stretto restano solo le icone. I **permessi** sono scritti a parole, per esempio «Proprietario: lettura e scrittura · Altri: sola lettura» (il gruppo compare solo quando è diverso dagli altri); lasciando il puntatore sopra si vede la forma breve, come `-rw-r--r--`. I file che si possono eseguire, come programmi e script, hanno l'etichetta **Eseguibile**.

Senza selezione il pannello mostra il riepilogo dell'archivio: numero di file e cartelle, dimensione originale e compressa, spazio risparmiato e grafico per tipo. Quando lo spazio risparmiato è sotto il 10%, al posto della barra una frase spiega il motivo (per esempio che foto, video e PDF sono già compressi).

## Vista compatta

Con <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>L</kbd> passi dalla vista completa a una finestra piccola, con l'elenco a righe e i comandi essenziali: aggiungi, converti e verifica stanno nell'intestazione. Anche la creazione e la conversione hanno la loro versione compatta.

## Ispezione di app e pacchetti (`BundleInspector`)

Quando un archivio contiene un'app per Mac (`.app`), un'estensione (`.appex`), un plug-in, un framework o un pacchetto di installazione (`.pkg`), Archiva legge in memoria `Info.plist`, icone e intestazioni Mach-O e mostra nel pannello informazioni:

- **Identità e versione**: icona, versione, build, bundle ID, categoria e versione minima di macOS richiesta.
- **Architetture**: se il binario è per *Apple Silicon* (`arm64`), *Intel* (`x86_64`) o *universale*.
- **Firma**: presenza della firma del codice (`_CodeSignature`), del ticket di notarizzazione e della ricevuta del Mac App Store (`_MASReceipt`).
- **Pacchetti di installazione (`.pkg`)**: dall'indice XAR, senza estrarre nulla, titolo, versione, componenti inclusi, dimensione installata, percorso di installazione, presenza di script e firma.

## Estrazione con il trascinamento

Archiva usa `Transferable` con `FileRepresentation` di macOS:

1. Seleziona uno o più file nell'elenco (oppure trascina la grande icona dal pannello informazioni).
2. Trascinali in una cartella del Finder o sulla Scrivania.
3. L'estrazione avviene solo al rilascio:
   - per i file protetti, Archiva chiede la password al rilascio (e la richiede di nuovo se è sbagliata);
   - un banner mostra l'avanzamento dell'estrazione;
   - i file estratti non sovrascrivono mai quelli con lo stesso nome già presenti.

## Estrazione su comando (<kbd>⌘</kbd> <kbd>E</kbd> e <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>E</kbd>)

Con il pulsante in fondo alla finestra (**Estrai tutto** o **Estrai N elementi**, anche con <kbd>↩</kbd>), con **Estrai…** nel pannello informazioni, dal menu File o dal menu contestuale:
- **Estrai selezione…** (<kbd>⌘</kbd> <kbd>E</kbd>): estrae solo gli elementi selezionati.
- **Estrai tutto…** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>E</kbd>): estrae l'intero archivio.
- **Cartelle**: se l'archivio ha un solo elemento alla radice viene estratto direttamente, altrimenti Archiva crea una cartella con il nome dell'archivio (nelle Impostazioni puoi chiedere di crearla sempre).
- **Destinazione**: nelle Impostazioni scegli se chiedere la cartella ogni volta, estrarre accanto all'archivio o usare sempre una cartella scelta, e se mostrare il risultato nel Finder al termine.
- **Sicurezza**: l'estrazione blocca i percorsi che uscirebbero dalla cartella di destinazione (`..`, link simbolici); in caso di errore o annullamento i file parziali vengono rimossi.

### Spazio libero e rimedi agli errori

Prima di scrivere, Archiva controlla che nella destinazione ci sia posto per i file estratti. Su dischi esterni, chiavette, volumi exFAT o HFS+ e dischi di rete macOS riporta spesso 0 byte liberi anche quando lo spazio c'è: Archiva usa la stima più alta tra quelle del sistema e, se nessuna è utile, salta il controllo invece di bloccare l'estrazione.

Se un'estrazione non riesce, un banner mostra il messaggio intero e propone un rimedio secondo l'errore:

- **spazio insufficiente**: **Scegli un'altra cartella…** oppure **Estrai comunque**, che estrae senza controllare lo spazio, per quando la stima del sistema è sbagliata (se il disco si riempie davvero, l'estrazione si ferma con un errore);
- **cartella in cui non si può scrivere**: **Scegli un'altra cartella…**;
- **errore di lettura o di scrittura passeggero**: **Riprova**, con la stessa destinazione;
- **archivio danneggiato o non supportato**: solo il messaggio, perché riprovare non cambierebbe nulla.

Anche quando non riescono una modifica, una verifica, una conversione o una creazione il banner mostra il messaggio intero, che si può selezionare e copiare.
