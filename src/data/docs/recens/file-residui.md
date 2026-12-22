---
title: "File residui"
description: "Trovare i file lasciati dalle app già rimosse: come Recens li riconosce, quali sono sicuri da togliere, come tenerli e come rimetterli a posto."
project: "recens"
order: 9
section: "Pulizia"
---

Quando sposti un'app nel Cestino, le sue impostazioni, cache e dati restano nella Libreria. **Pulizia del Mac › Residui** li cerca, nella tua Libreria e in quella di sistema, e li raggruppa per app.

## Come li riconosce

- **Dagli elenchi di Homebrew**, che per molte app dicono quali file lasciano.
- **Dal bundle ID**, l'identificativo dell'app: se nessuna app installata lo usa, il file è orfano.
- **Dal nome** della cartella, uguale a quello di un'app del catalogo che non hai.

Ogni gruppo dice di quale app è, quando Recens l'ha vista l'ultima volta e **perché lo propone**. I file di app installate, di Apple e di strumenti ancora presenti sono esclusi.

## Sicuri o da controllare

- **Sicuri da rimuovere**: Homebrew o il bundle ID mostrano che nessuna app installata li usa. Sono già scelti, tranne quelli modificati negli ultimi 30 giorni.
- **Da controllare**: trovati solo per nome, dello stesso sviluppatore di un'app che hai, o cambiati di recente. Non sono scelti: un'altra app potrebbe usarli.
- **Build di sviluppo**: lasciate da app compilate con Xcode su questo Mac. Non sono scelte.

Se non riconosci un gruppo, aprilo per vedere i file e i motivi, oppure usa **Cerca sul web**, che apre il browser con il suo nome o identificativo.

## Togliere, tenere, rimettere a posto

**Sposta nel Cestino** sposta i gruppi scelti; per i file di sistema macOS chiede la password. Subito dopo, **Rimetti a posto** riporta i file dov'erano. Finché non svuoti il Cestino, i file si possono recuperare anche da lì.

**Tieni** toglie un gruppo dalle proposte, anche nelle ricerche successive. I gruppi tenuti si rivedono nel filtro **Tenuti**.

## Estensioni di sistema

Un'estensione di sistema rimasta senza la sua app non può andare nel Cestino: la toglie solo macOS. Recens la mostra e spiega come fare: reinstallare l'app e poi spostarla nel Cestino dal Finder.

## Nomi dall'App Store

Per dare un nome ai residui che non riconosce, Recens ne chiede l'identificativo all'App Store. Ad Apple arrivano solo quei bundle ID. Si spegne in **Impostazioni › Pulizia**, con **Cerca nell'App Store i residui sconosciuti**.
