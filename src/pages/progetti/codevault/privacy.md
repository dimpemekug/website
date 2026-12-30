---
layout: ../../../layouts/LegalLayout.astro
title: "Privacy di CodeVault"
description: "Privacy dell'app CodeVault: quali dati vengono trattati, come funziona la sincronizzazione iCloud e perché lo sviluppatore non riceve alcun dato."
lastUpdated: 2026-12-23
---
Questa Informativa sulla Privacy descrive come **CodeVault** tratta i dati.

## Sintesi

- Non è richiesto alcun account
- Non vengono utilizzati strumenti di analytics
- Non vengono utilizzati SDK pubblicitari né SDK di tracciamento
- Non viene effettuato alcun tracciamento dell'utente
- Lo sviluppatore non ha server e non riceve alcun dato
- Snippet e note restano sui dispositivi dell'utente e, se la sincronizzazione è attiva, nel suo account iCloud privato

## Dati trattati dall'app

CodeVault tratta esclusivamente i contenuti che l'utente crea o importa:

- snippet di codice (titolo, descrizione, codice, linguaggio, categoria, tag)
- note (titolo, descrizione, contenuto, formato, categoria, tag)
- elementi nel cestino, conservati per 30 giorni e poi eliminati definitivamente
- le versioni precedenti di snippet e note (le ultime 20 per elemento)
- testi, codice e file che l'utente salva dal menu Condividi, importa o trascina nell'app
- le ricerche salvate
- le preferenze dell'app: tema, colore di accento, lingua, impostazioni dell'editor, blocco biometrico, sincronizzazione iCloud

## Raccolta dei dati

Lo sviluppatore non raccoglie, non riceve, non vende e non condivide dati dell'utente.

## Sincronizzazione iCloud

La sincronizzazione iCloud è attiva per impostazione predefinita e può essere disattivata in Impostazioni › Backup e importazione.

Quando è attiva, snippet, note e le loro versioni precedenti vengono sincronizzati tra i dispositivi dell'utente tramite il **database privato CloudKit** del suo account iCloud, e le preferenze tramite l'archivio chiave-valore di iCloud. Questi dati sono gestiti da Apple secondo la propria informativa sulla privacy e non sono accessibili allo sviluppatore.

Se iCloud non è disponibile, l'app funziona in sola modalità locale.

## Blocco biometrico

Il blocco con Face ID o Touch ID è facoltativo. L'autenticazione è gestita interamente dal sistema operativo: CodeVault riceve solo l'esito (riuscita o non riuscita) e non ha mai accesso a dati biometrici.

## Spotlight, widget, Comandi Rapidi e Siri

Per la ricerca di sistema e i widget, CodeVault mette a disposizione del sistema operativo, sul dispositivo, solo titoli, descrizioni, tag e linguaggi di snippet e note, mai il codice. Comandi Rapidi e Siri possono leggere il codice di uno snippet solo quando l'utente chiede di copiarlo. Con il blocco dell'app attivo snippet e note non sono disponibili fuori dall'app.

## Condividi

Ciò che l'utente salva in CodeVault dal menu Condividi di un'altra app resta sul dispositivo, in una cartella comune all'app e alla sua estensione, finché l'app non lo importa.

## Appunti

Se l'opzione "Suggerisci incolla dagli appunti" è attiva, alla creazione di un nuovo snippet CodeVault può leggere gli appunti per proporre di incollare il codice copiato. Il contenuto degli appunti resta sul dispositivo. L'opzione può essere disattivata nelle impostazioni dell'editor.

## Esportazione e importazione

Backup JSON, esportazioni Markdown e PDF vengono creati solo su richiesta dell'utente e salvati nella posizione che l'utente sceglie. L'importazione legge solo il file selezionato dall'utente.

## Servizi di terze parti

CodeVault non contiene SDK di analytics, pubblicità, crash reporting o tracciamento. L'unico servizio esterno utilizzato è iCloud di Apple, per la sincronizzazione descritta sopra.

## Condivisione dei dati

CodeVault non condivide dati dell'utente con lo sviluppatore o con terze parti, per nessuna finalità: analytics, pubblicità, profilazione o tracciamento. Se la sincronizzazione iCloud è attiva, i dati restano nell'account iCloud privato dell'utente (vedi «Sincronizzazione iCloud»).

## Conservazione dei dati

L'app salva sul dispositivo, nel proprio contenitore:

- snippet, note, elementi nel cestino e versioni precedenti
- le bozze degli editor non ancora salvate
- le preferenze: tema, colore di accento, lingua, impostazioni dell'editor, blocco biometrico, sincronizzazione iCloud

Se la sincronizzazione iCloud è attiva, snippet, note e versioni precedenti sono conservati anche nel database privato CloudKit dell'utente e le preferenze nell'archivio chiave-valore di iCloud.

## Conservazione e cancellazione

- Gli elementi eliminati finiscono nel cestino e vengono rimossi definitivamente dopo 30 giorni, o subito con "Svuota cestino". Se la sincronizzazione iCloud è stata disattivata possono restarci più a lungo, finché l'utente non svuota il cestino.
- Eliminando l'app vengono rimossi i dati locali.
- I dati sincronizzati in iCloud possono essere eliminati da Impostazioni › [nome utente] › iCloud › Gestisci spazio › CodeVault (iPhone/iPad) o da Impostazioni di Sistema › [nome utente] › iCloud (Mac).

Poiché lo sviluppatore non riceve né conserva alcun dato, non può accedere, correggere o cancellare i dati dell'utente per suo conto.

## Minori

CodeVault non raccoglie dati di alcun utente, inclusi i minori.

## Sicurezza

L'app si affida ai meccanismi di sicurezza di iOS, iPadOS e macOS. Il blocco facoltativo con Face ID o Touch ID protegge l'accesso all'app; i dati sincronizzati sono gestiti da iCloud secondo le condizioni di Apple.

Nessun metodo di archiviazione su dispositivo può essere garantito come completamente sicuro.

## Modifiche a questa informativa

Questa Informativa sulla Privacy può essere aggiornata nelle future versioni dell'app. L'ultima versione dovrebbe essere resa disponibile all'URL pubblico della privacy policy usato in App Store Connect.

## Contatti

Sviluppatore / Editore: `dimpemekug`

Email di supporto: [dimpemekug.app@gmail.com](mailto:dimpemekug.app@gmail.com)
