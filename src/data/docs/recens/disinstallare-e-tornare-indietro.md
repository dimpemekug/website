---
title: "Disinstallare e tornare indietro"
description: "Togliere una o più app con i file collegati e ripristinare la versione precedente dopo un aggiornamento: cosa va nel Cestino e cosa si cancella."
project: "recens"
order: 5
section: "Le tue app"
---

## Disinstallare un'app

Dal menu **…** di un'app scegli **Disinstalla…**. Recens mostra come verrà tolta e i **file collegati nella tua Libreria**: impostazioni, cache e dati.

- Le app di **Homebrew** si tolgono con `brew uninstall`.
- Le altre vanno nel **Cestino**. Se appartengono all'amministratore, macOS può chiedere la password.
- Le app che fanno parte di macOS non si possono disinstallare.

Tra i file collegati sono già scelti quelli riconosciuti dall'identificativo dell'app. Quelli trovati solo **per nome**, o che potrebbero essere condivisi con altre app, hanno un'etichetta arancione e non sono scelti: controlla prima di aggiungerli. Anche questi file vanno nel Cestino.

Per le app di Homebrew c'è anche **Togli anche impostazioni e file di supporto (zap)**. Attenzione: questi file li cancella Homebrew e **non passano dal Cestino**.

Se hai già tolto un'app senza Recens, cerca quello che ha lasciato in [File residui](/progetti/recens/docs/file-residui).

## Disinstallare più app insieme

1. In **App installate** premi **Scegli** e fai clic sulle app da togliere, anche in griglia. Vanno bene anche le caselle, <kbd>⌘</kbd> clic, <kbd>⇧</kbd> clic e <kbd>⌘</kbd> <kbd>A</kbd>.
2. Premi **Disinstalla … app…** nella barra in basso, oppure <kbd>⌘</kbd> <kbd>⌫</kbd>.
3. Nel foglio di conferma controlla le app e apri una riga per vedere i suoi file collegati. In fondo leggi quante app e quanti file stai per togliere, con lo spazio che occupano.

Per i file collegati e per l'opzione zap valgono le stesse regole di un'app sola; zap vale per tutte le app di Homebrew scelte. Le app di macOS sono elencate come non disinstallabili.

Le app vengono tolte una alla volta, e se una non riesce le altre continuano. Quelle dell'amministratore vanno al Finder tutte insieme, così la password si chiede una volta; i cask installati con un pacchetto possono chiederla per conto loro. Alla fine un riepilogo dice quali app sono state tolte, lo spazio liberato o finito nel Cestino e il motivo di quelle rimaste.

Nella colonna a destra, la scheda delle app inutilizzate ha il pulsante **Scegli cosa disinstallare…**: apre lo stesso foglio con quelle non aperte da più di 90 giorni, senza nessuna già scelta.

## Le versioni precedenti

Prima di un aggiornamento Sparkle o Homebrew, Recens conserva una copia dell'app che hai. Le copie stanno in **Pulizia del Mac › Versioni**, ognuna con lo spazio e i giorni che mancano alla cancellazione automatica.

Le app aggiornate dall'App Store non hanno una copia.

### Ripristinare

1. Apri **Pulizia del Mac › Versioni**, oppure la scheda **Cronologia** nei dettagli dell'app.
2. Premi **Ripristina…** e conferma.

La versione attuale va nel Cestino e quella conservata torna al suo posto. Recens smette di proporre la versione che hai tolto; quando ne esce una ancora più nuova, ricompare.

I dati dell'app non fanno parte della copia. Se la versione nuova ha già convertito i suoi documenti o il suo archivio, quella vecchia potrebbe non leggerli.

### Per quanto tempo

Il periodo è di 14 giorni e si cambia in **Impostazioni › Pulizia**, o nella colonna a destra della pagina: 3, 7, 14, 30 giorni oppure **Mai**. Se accorci il periodo e qualche copia sta per scadere, Recens chiede conferma.

Su un disco APFS la copia non occupa spazio in più finché i file dell'app non cambiano.
