---
title: "Sfogliare e gestire i file"
description: "Sfogliare un server in Portus: elenco o griglia, ordine, file nascosti, anteprima, ricerca, rinominare, spostare, copiare tra server, permessi ed eliminare."
project: "portus"
order: 3
section: "File"
---

Apri un server dall'elenco: Portus si collega e mostra la cartella iniziale, o l'ultima cartella aperta se **Riapri l'ultima cartella** è attiva. Un tocco o un doppio clic apre una cartella o mostra l'anteprima di un file.

## Muoversi tra le cartelle

- **Sul Mac** in basso c'è la barra del percorso, come nel Finder: un clic su un livello torna lì. A destra il numero di elementi o di quelli selezionati. Il menu **Vai** ha **Indietro** (<kbd>⌘</kbd> <kbd>[</kbd>), **Cartella superiore** (<kbd>⌘</kbd> <kbd>↑</kbd>) e **Apri** (<kbd>⌘</kbd> <kbd>↓</kbd>).
- **Su iPhone e iPad** sopra i file c'è il percorso a briciole: un tocco su una cartella risale lì. Il menu del titolo elenca le cartelle superiori, più **Copia percorso** e **Disconnetti**; sull'iPhone ha anche le cartelle preferite e recenti.

## Elenco o griglia

In **Opzioni vista › Vista** scegli **Elenco** o **Griglia**. La griglia mostra i file come riquadri con miniature grandi, adattati alla larghezza della finestra; la scelta resta tra un avvio e l'altro. Su iPhone e iPad, mentre selezioni gli elementi, torna l'elenco.

## Colonne e ordine

Nell'elenco le colonne sono **Nome**, **Data di modifica**, **Dimensione** e **Permessi**, mostrate secondo lo spazio disponibile; i permessi compaiono solo se il server li fornisce (non con WebDAV e S3). Sugli schermi larghi un clic sull'intestazione ordina, un altro clic inverte l'ordine.

Il menu **Opzioni vista** ha:

- **Ordina per**: **Nome**, **Data di modifica**, **Dimensione** o **Tipo**; **Ordine** **Crescente** o **Decrescente**. Le cartelle stanno sempre in cima.
- **Mostra file nascosti e di sistema**: i file il cui nome comincia con un punto, come `.htaccess`, e quelli che Windows, i NAS e Office lasciano nelle cartelle: `Thumbs.db`, `desktop.ini`, `$RECYCLE.BIN`, `@eaDir`, `#recycle`, `lost+found`, `Icon` e i file di blocco `~$…` di Office.
- **Mostra anteprima** (su iPad e Mac, <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>P</kbd>; sul Mac anche nel menu **Vista**): il pannello di anteprima, descritto sotto.
- **Aggiorna** (<kbd>⌘</kbd> <kbd>R</kbd>); su iPhone e iPad anche trascinando l'elenco verso il basso.
- **Seleziona** (su iPhone e iPad): nella barra in basso compaiono **Scarica**, **Sposta in…** ed **Elimina…** per gli elementi scelti.

## Miniature e anteprima

- Le **miniature** delle immagini (JPEG, PNG, HEIC, GIF, TIFF, WebP, BMP) fino a 12 MB arrivano dal server una alla volta e restano in una cache sul dispositivo. Si spengono con **Mostra miniature** nelle impostazioni.
- **Anteprima** scarica il file in una cartella temporanea e lo apre con Quick Look; sul Mac c'è anche la barra spaziatrice. I file oltre 200 MB vanno invece nella coda degli scaricamenti.
- Il **pannello di anteprima**, su iPad e Mac, è un riquadro a destra dei file con la miniatura, il nome e le informazioni dell'elemento scelto, più i pulsanti **Anteprima** (**Apri** per una cartella) e **Scarica**.

## Il menu di un elemento

Con il tasto destro, o tenendo premuto su iPhone e iPad:

| Comando | Cosa fa |
| :--- | :--- |
| **Anteprima** | Quick Look del file |
| **Scarica** | Mette il file o la cartella nella coda dei trasferimenti |
| **Condividi…** | Su iPhone e iPad, per un file fino a 200 MB |
| **Apri** | Apre la cartella |
| **Rinomina…** | Sul Mac anche con <kbd>↩</kbd> |
| **Sposta in…** | In un'altra cartella dello stesso server |
| **Copia su server** | In una cartella di un server salvato, anche lo stesso |
| **Modifica testo** | Apre l'editor, per i file fino a 2 MB (vedi [Modificare i file di testo](/progetti/portus/docs/modificare-i-file-di-testo)) |
| **Modifica con** | Solo sul Mac: apre il file in un'altra app |
| **Permessi…** | Solo FTP e SFTP |
| **Informazioni** | Nome, percorso, tipo, dimensione, data, permessi, proprietario, gruppo e destinazione dei collegamenti |
| **Copia percorso** | Copia il percorso completo sul server |
| **Elimina…** | Elimina dal server |

Su iPhone e iPad si scorre anche sulle righe: verso sinistra **Elimina** e **Rinomina**, verso destra **Scarica**.

## Cartelle nuove e caricamenti

Il menu **+** (**Aggiungi**) ha **Nuova cartella**, **Carica file…**, **Carica cartella…** e **Sincronizza cartelle…** (vedi [Sincronizzare le cartelle](/progetti/portus/docs/sincronizzare-le-cartelle)). Puoi anche trascinare file e cartelle nell'elenco per caricarli.

Sul Mac un file trascinato fuori dalla finestra, nel Finder o in Mail, viene scaricato al momento; le cartelle non si possono trascinare fuori.

I file scaricati finiscono nella cartella **Download** del Mac; su iPhone e iPad nell'app File, in **Sul mio iPhone › Portus › Downloads**. La cartella non si può cambiare.

## Spostare e copiare

**Sposta in…** apre un selettore di cartelle dello stesso server: entra nella cartella e scegli **Sposta qui**. **Copia su server** fa lo stesso su un altro server: il file passa dal dispositivo (prima scaricato, poi caricato) e le cartelle si copiano con tutto il contenuto. La copia compare nei trasferimenti.

## Eliminare

**Elimina…** chiede conferma: gli elementi spariscono **subito dal server**, senza cestino, e le cartelle si eliminano con tutto quello che contengono.

Una cartella grande si elimina più file alla volta, e la sua riga mostra prima quanti elementi ha trovato, poi quanti ne ha eliminati. Se il server rifiuta o rallenta, Portus riprova da solo e la riga lo dice. Il pulsante ✕ nella riga, o **Ferma l'eliminazione** nel menu dell'elemento, interrompe: la cartella resta con quello che non è ancora stato eliminato.

## Permessi

**Permessi…** mostra una griglia con **Proprietario**, **Gruppo** e **Altri** e le colonne **Lettura**, **Scrittura** ed **Esecuzione**, più il valore **Numerico** (come `755`) e quello **Simbolico**. **Applica** li scrive sul server. Con FTP usa il comando `SITE CHMOD`; con SFTP esegue `chmod` sul server, quindi non funziona sui server che accettano solo SFTP e non i comandi. WebDAV e S3 non hanno permessi.

## Cercare

Il campo **Cerca nei nomi, o \*.jpg** ha due ambiti:

- **Questa cartella** filtra l'elenco mentre scrivi.
- **Sottocartelle** cerca in tutte le cartelle sotto quella aperta, dopo aver premuto Invio. Si ferma a 20 livelli, 1.000 risultati o 5.000 cartelle.

La ricerca non distingue maiuscole e accenti; `*` e `?` funzionano come caratteri jolly. I file nascosti compaiono solo se sono mostrati. Un clic su un risultato apre la sua cartella.

## Cartelle preferite e recenti

Il pulsante a segnalibro (sull'iPhone le stesse voci sono nel menu del titolo) ha **Aggiungi questa cartella alle preferite** (<kbd>⌘</kbd> <kbd>D</kbd> sul Mac) e gli elenchi delle **Cartelle preferite** e **Cartelle recenti** del server. Le preferite compaiono anche sotto il server nell'elenco dei server (vedi [Organizzare e importare i server](/progetti/portus/docs/organizzare-e-importare-i-server)).
