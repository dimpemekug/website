---
title: "Cartelle sorvegliate"
description: "Le cartelle sorvegliate di Tonalis: i file audio che arrivano in una cartella si convertono da soli con il suo preset. Opzioni, originali e sottocartelle."
project: "tonalis"
order: 6
section: "Automazione"
---

Una cartella sorvegliata converte da sola i file audio che ci arrivano, con il preset scelto per quella cartella. Serve per esempio per una cartella in cui copi le registrazioni da un registratore, o in cui un'altra app salva i suoi file.

## Aggiungere una cartella

In **Impostazioni › Cartelle sorvegliate** fai clic su **Aggiungi cartella…** e scegli la cartella. Tonalis la sorveglia subito, con il preset scelto in quel momento nella finestra principale.

I file che sono già nella cartella restano come sono. Per convertire anche quelli, usa **Converti i file già presenti**.

## Le opzioni di ogni cartella

Ogni cartella ha la sua sezione, con in testa il nome della cartella e sotto il percorso di quella che la contiene:

- **Sorveglia questa cartella**: accende e spegne la cartella senza toglierla. Una cartella spenta mostra solo questo interruttore e i pulsanti in fondo; le altre opzioni tornano quando la riaccendi.
- **Attività**: quanti file ha convertito la cartella da quando Tonalis è aperta e qual è l'ultimo, per esempio «12 file convertiti · ultimo: Intervista.wav, 10 minuti fa». Il conto non si salva e riparte a ogni apertura dell'app.
- **Preset**: il preset con cui convertire.
- **Guarda anche nelle sottocartelle**: spenta per impostazione predefinita. Accesa, Tonalis converte anche i file che arrivano nelle sottocartelle.
- **File convertiti**: **Nella sottocartella «Convertiti»** (predefinito) oppure **In un'altra cartella…**. L'altra cartella non può essere quella sorvegliata né una sua sottocartella, altrimenti i file convertiti verrebbero convertiti di nuovo.
- **Dopo la conversione, gli originali**: **Restano dove sono** (predefinito), **Vanno in «Originali»** (una sottocartella) o **Vanno nel Cestino**. Tonalis non elimina mai un file definitivamente: dal Cestino si recupera finché non lo svuoti.

I pulsanti in fondo alla sezione sono **Converti i file già presenti** (solo per le cartelle accese), **Mostra nel Finder** e **Togli**, che smette di sorvegliare la cartella (i file restano dove sono).

Le sottocartelle «Convertiti» e «Originali» prendono il nome nella lingua dell'app al momento in cui aggiungi la cartella. Tonalis non guarda i file che contengono. Se i file arrivano in sottocartelle, le stesse sottocartelle si ricreano dentro «Convertiti» e «Originali».

## Quando un file è arrivato

Tonalis aspetta che la copia di un file sia finita prima di convertirlo: considera arrivato un file quando dimensione e data di modifica restano uguali per 2 secondi. Un file grande copiato da un disco esterno o dalla rete parte quindi solo alla fine della copia.

## Quando funziona

Le cartelle sorvegliate funzionano finché Tonalis è aperta, anche solo con l'icona nella barra dei menu: con una cartella sorvegliata attiva, Tonalis resta aperta anche quando chiudi la finestra. I file arrivati mentre l'app era chiusa contano come già presenti: per convertirli usa **Converti i file già presenti**. Per avere Tonalis sempre pronta, accendi **Apri Tonalis all'accesso** in Impostazioni › Generale.

Le cartelle sorvegliate convertono sempre subito, anche con l'avvio manuale della finestra principale, e usano la destinazione della cartella, non quella della finestra.

## Sospendere

**Sospendi tutte le cartelle**, in cima alla scheda, ferma tutte le cartelle insieme. Lo stesso interruttore c'è nel menu della barra dei menu (**Sospendi tutte**), con una voce per accendere e spegnere ogni cartella.

## Il permesso

Per sorvegliare una cartella e scriverci dentro, Tonalis ha bisogno del permesso della sandbox, che chiede quando aggiungi la cartella. Se il permesso manca (per esempio perché l'hai tolto in Impostazioni › Permessi), accanto al percorso compare **Permesso mancante** con il pulsante **Consenti…**.
