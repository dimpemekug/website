---
title: "Convertire i file"
description: "Come convertire file e cartelle con Tonalis: area di rilascio, avvio automatico o manuale, destinazione, coda, Dock e notifica a fine lavoro."
project: "tonalis"
order: 2
section: "Iniziare"
---

## Aggiungere i file

Nella finestra principale ci sono più modi per dare a Tonalis i file da convertire:

- **Trascinali** nell'area «Trascina qui l'audio»: file singoli o cartelle intere. Dalle cartelle Tonalis prende i file audio di tutte le sottocartelle, in ordine di nome, saltando i file nascosti.
- **Fai clic sull'area** per sceglierli in un pannello.
- Usa **File › Converti file…** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>O</kbd>), o la stessa voce nel menu dell'icona nella barra dei menu.
- Dal Finder, con **Converti con Tonalis** nel menu contestuale (vedi [Finder, barra dei menu e Dock](/progetti/tonalis/docs/finder-barra-dei-menu-e-dock)).

Oltre ai file audio, Tonalis accetta i video **MOV, MP4 e M4V**: ne converte solo l'audio. L'elenco completo è in [Formati](/progetti/tonalis/docs/formati).

Se trascini tenendo premuto <kbd>⌥</kbd>, i file non si convertono: si aprono nello [Studio](/progetti/tonalis/docs/studio). Lo stesso fa il pulsante **Apri un file nello Studio…** sotto l'area.

## Scegliere il preset

Sotto l'area, il menu **Converti in** sceglie il preset con cui convertire. Sotto il menu compare un riassunto del preset (per esempio «AAC · 256 kbps») e una stima del peso: «circa 1,9 MB al minuto». Il pulsante accanto al menu mostra le impostazioni del preset e porta a **Modifica preset…**.

I cinque preset che arrivano con l'app e come crearne di nuovi sono spiegati in [Preset](/progetti/tonalis/docs/preset).

### Formato e qualità nella finestra

Se preferisci scegliere ogni volta formato e qualità, in Impostazioni › Conversione › **Nella finestra** scegli **Formato e qualità**. Al posto del menu dei preset compaiono:

- i sei formati come pulsanti affiancati: **MP3, AAC, ALAC, FLAC, WAV, AIFF** (prima quelli compressi, poi quelli senza perdita);
- tre menu: **Qualità** (bitrate e bitrate variabile, oppure profondità in bit), **Frequenza** e **Canali**.

Le scelte si ricordano tra un avvio e l'altro. In questo modo la conversione non normalizza il volume e non taglia i silenzi, copia i tag dell'originale e tiene il nome originale del file. I preset restano per lo Studio e le cartelle sorvegliate.

## Avvio automatico o manuale

In Impostazioni › Conversione › **Avvio della conversione**:

- **Automatico** (predefinito): i file si convertono appena li rilasci.
- **Manuale**: i file rilasciati restano nell'area in un elenco («3 file da convertire»). Puoi aggiungerne altri, toglierne uno con la crocetta, svuotare l'elenco con **Svuota** e cambiare formato. Parti con **Converti** o con <kbd>↩</kbd>.

Il servizio **Converti con Tonalis** del Finder e le cartelle sorvegliate convertono sempre subito, anche con l'avvio manuale.

## Dove finiscono i file

Il menu sotto il preset («Salva accanto all'originale») sceglie la destinazione:

- **Accanto all'originale** (predefinito): ogni file convertito va nella cartella del suo originale.
- **In una cartella**: tutti i file vanno nella cartella scelta con **Scegli cartella…**. Con **Ricrea le sottocartelle trascinate** (attiva per impostazione predefinita, in Impostazioni › Conversione) le sottocartelle di una cartella trascinata si ricreano nella destinazione: `Album/CD1/01.flac` diventa `Album/CD1/01.m4a` dentro la cartella di destinazione.

Il nome del file convertito viene dal preset: di solito è quello dell'originale con la nuova estensione.

### Il permesso per la cartella

Per la sandbox di macOS, trascinare un file dà accesso solo a quel file. La prima volta che Tonalis deve salvare accanto a un file di una cartella nuova, mostra un pannello per autorizzare la cartella; il permesso vale anche per le sue sottocartelle e resta in Impostazioni › Permessi. Se trascini una cartella intera, il permesso c'è già e non compare nessun pannello. Se annulli il pannello, i file di quella cartella vengono saltati e la finestra lo segnala. Vedi [Impostazioni e permessi](/progetti/tonalis/docs/impostazioni-e-permessi).

## La coda

Durante la conversione l'area mostra «Converto 8 file», quanti sono pronti («4 di 8»), la barra di avanzamento e quanto manca («ancora circa 40 s»; nei primi secondi «Calcolo il tempo rimanente…»). Sotto ci sono i file in lavorazione, ognuno con la sua barretta (oltre i tre, «e altri 2 in corso»), e **Annulla**. Con l'avvio manuale, i file rilasciati mentre la coda lavora aspettano il pulsante **Aggiungi alla coda**.

Alla fine l'area dice quanti file sono pronti e quanto spazio hanno fatto risparmiare, per esempio «58 MB in meno · −53 %» (in arancione se i file sono cresciuti), con **Mostra nel Finder** e **Nuova conversione**. Sotto, la pastiglia **Trascina i file da qui** porta tutti i file convertiti insieme nel Finder, in Musica, in Mail o in un'altra app.

Sotto, la **Coda** elenca ogni file. È aperta all'inizio e Tonalis ricorda se la chiudi; da chiusa, la sua intestazione riassume quanti file sono completati, non riusciti e da fare. Allargando la finestra l'elenco cresce fino a mostrare tutti i file. Durante la conversione l'elenco scorre da solo fino ai file in lavorazione, tranne quando ci tieni sopra il puntatore.

Le pastiglie in cima filtrano l'elenco, ognuna con il suo conteggio: **Tutti**, **Da fare** (in attesa o in conversione), **Non riusciti** (compresi gli annullati) e **Completati**. A fine lavoro, il pulsante «2 non riusciti» apre la coda già filtrata sui non riusciti.

Per ogni file la riga mostra:

- il nome del file prodotto, da quale formato a quale e quanto pesa rispetto all'originale, per esempio «FLAC → AAC · 13,7 MB → 6,4 MB · −53 %»; se il file convertito è più grande, la percentuale è in arancione. Il formato di partenza viene dall'estensione: un file `.m4a` compare come «M4A», che sia AAC o Apple Lossless;
- una riga completata si trascina nel Finder o in un'altra app, per copiarci il file convertito;
- per un file in attesa, il suo posto in fila («In attesa · 3°»); per uno in conversione, la barra di avanzamento;
- per un file non riuscito, l'errore su una riga (il testo intero è nel suggerimento) e **Riprova**;
- al passaggio del mouse, i pulsanti per mostrarlo nel Finder e per aprirlo nello Studio.

Puoi scegliere più righe con <kbd>⌘</kbd> o <kbd>⇧</kbd> e un clic, e agire su tutte insieme:

- **doppio clic** o <kbd>↩</kbd>: apre nello Studio i file scelti;
- **barra spaziatrice**: l'anteprima rapida, come nel Finder (del file convertito, se c'è, altrimenti dell'originale);
- <kbd>⌫</kbd>: toglie dalla coda i file finiti tra quelli scelti; quelli ancora da fare restano;
- **clic destro**: **Apri nello Studio** (con un solo file), **Mostra nel Finder** e **Modifica i tag** (dei file convertiti), **Copia l'errore** (con un solo file non riuscito), **Riprova**, **Annulla** e **Togli dalla coda**, secondo lo stato dei file scelti.

I file trascinati sull'elenco si aggiungono come sull'area di rilascio. In cima alla coda ci sono anche **Riprova i non riusciti** e **Togli i completati**.

Tonalis converte qualche file alla volta: quanti lo decidi in Impostazioni › Conversione › **Conversioni in parallelo** (da 1 a 8; all'inizio i core ad alte prestazioni del Mac meno uno, tra 2 e 8).

## Dock e notifica

Mentre converte, l'icona nel Dock mostra quanti file mancano e una barra di avanzamento. Se alla fine Tonalis è dietro le altre app, arriva una notifica con quanti file sono pronti e quanti non sono riusciti, e il pulsante **Mostra nel Finder**. Il permesso per le notifiche viene chiesto alla prima conversione; la notifica si spegne con **Avvisa quando la conversione è finita** in Impostazioni › Conversione.
