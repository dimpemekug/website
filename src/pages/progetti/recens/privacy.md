---
layout: ../../../layouts/LegalLayout.astro
title: "Privacy di Recens"
description: "Informativa completa sulla privacy dell'app Recens: quali dati restano sul Mac, quali servizi contatta per cercare gli aggiornamenti e cosa puoi spegnere."
lastUpdated: 2026-12-22
---
Questa informativa descrive come **Recens**, app per macOS che tiene aggiornate le altre app del Mac, tratta i dati.

## In breve

- Nessun account richiesto
- Nessun sistema di analisi, SDK pubblicitario o tracciamento
- Lo sviluppatore non riceve alcun dato dall'app
- Per cercare gli aggiornamenti, Recens interroga servizi di terzi (Apple, Homebrew, i siti degli sviluppatori delle app)

## Dati che restano sul Mac

- le preferenze dell'app
- la cronologia di aggiornamenti e disinstallazioni, l'elenco delle app viste, il catalogo e le descrizioni scaricate, le versioni precedenti conservate, in `~/Library/Application Support/Recens`
- le icone scaricate dai siti delle app, in `~/Library/Caches/com.dimpemekug.Recens`

L'elenco delle app, la ricerca dei file residui, la pulizia e il Monitor leggono i dati del Mac e li usano solo sul Mac, salvo quanto indicato sotto. Le notifiche sono generate sul Mac.

## Dati che escono dal Mac

Ogni servizio contattato vede il tuo indirizzo IP e, nelle richieste fatte direttamente da Recens, il nome «Recens» come programma. In più:

- **Apple (itunes.apple.com)**: gli identificativi delle app installate dal Mac App Store e il paese impostato sul Mac, per conoscere le versioni disponibili. Per le descrizioni complete, l'identificativo o il nome dell'app di cui apri i dettagli. Per dare un nome ai file residui, gli identificativi che Recens non riconosce.
- **Homebrew (formulae.brew.sh)**: Recens scarica il catalogo e le statistiche pubbliche. Il confronto con le tue app avviene sul Mac.
- **Siti degli sviluppatori**: per le app che si aggiornano con Sparkle, Recens legge l'elenco delle versioni dall'indirizzo indicato dall'app e scarica da lì gli aggiornamenti.
- **Siti delle app e GitHub**: le icone e le descrizioni del catalogo arrivano dal sito di ogni app o dalla pagina del suo progetto su GitHub.
- **Comandi installati da te**: Recens usa `brew` e, se lo scegli, `mas`. Questi programmi si collegano ai propri servizi con le loro regole; Homebrew ha statistiche d'uso proprie, che si disattivano con `brew analytics off`.
- **Ricerca sul web**: se scegli «Cerca sul web» per un file residuo, il browser apre DuckDuckGo con il suo nome o identificativo.
- **Aggiornamenti di Recens**: Recens scarica una volta al giorno da GitHub (raw.githubusercontent.com) l'elenco delle proprie versioni; se ne installi una, il file arriva da GitHub.

Questi soggetti trattano i dati secondo le proprie regole.

## Cosa puoi spegnere

In Impostazioni puoi disattivare ognuna delle fonti degli aggiornamenti, le icone dai siti, le descrizioni complete, la ricerca dei residui sconosciuti nell'App Store e la ricerca di nuove versioni di Recens.

## Permessi

- **Accesso completo al disco** (facoltativo): per leggere le cartelle protette nella ricerca dei residui e nella pulizia
- **Automazione** (Finder e System Events): per spostare nel Cestino elementi che appartengono all'amministratore e per gli elementi login
- **Aiuto con privilegi** (facoltativo): per aggiornare le app che appartengono all'amministratore
- **Notifiche** (facoltativo): per avvisarti degli aggiornamenti

## Raccolta dei dati da parte dello sviluppatore

Lo sviluppatore non raccoglie, non riceve, non vende e non condivide dati dell'utente.

## Cancellazione dei dati

Per cancellare tutti i dati dell'app: disattiva l'aiuto con privilegi se lo hai attivato, chiudi Recens ed elimina le cartelle `~/Library/Application Support/Recens` e `~/Library/Caches/com.dimpemekug.Recens` e le preferenze `com.dimpemekug.Recens`. Insieme alla prima cartella si eliminano anche le versioni precedenti conservate.

## Modifiche

Eventuali modifiche a questa informativa saranno pubblicate in questa pagina con la nuova data.

## Contatti

Sviluppatore / Editore: `dimpemekug`

Email di supporto: [dimpemekug.app@gmail.com](mailto:dimpemekug.app@gmail.com)
