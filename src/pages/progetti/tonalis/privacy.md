---
layout: ../../../layouts/LegalLayout.astro
title: "Privacy di Tonalis"
description: "Privacy dell'app Tonalis: quali file tratta, dove vengono convertiti e perché l'audio non lascia mai il Mac, senza account né connessioni a Internet."
lastUpdated: 2026-12-04
---
Questa Informativa sulla Privacy descrive come **Tonalis** tratta i dati.

## Sintesi

- Non è richiesto alcun account
- Non vengono utilizzati strumenti di analytics
- Non vengono utilizzati SDK pubblicitari né SDK di terze parti
- Non viene effettuato alcun tracciamento dell'utente
- Tonalis non si connette a Internet e non comunica con alcun server
- I file audio e video vengono letti, analizzati e convertiti interamente sul Mac e non vengono mai inviati a server, né dello sviluppatore né di terze parti

## Dati trattati dall'app

Tonalis tratta esclusivamente:

- i file e le cartelle che l'utente sceglie di convertire o di cui vuole modificare i tag: trascinandoli nella finestra principale, nella finestra Tag o sull'icona nel Dock, con "Converti file…" o "Modifica i tag…", con "Apri con…" dal Finder o con i servizi "Converti con Tonalis", "Apri nello Studio di Tonalis" e "Modifica i tag con Tonalis"
- il contenuto di questi file: l'audio, anche quello dei video, e i metadati (titolo, artista, album, artista dell'album, compositore, anno, genere, numero di traccia e di disco con i totali, BPM, commento, testo della canzone, copyright e copertina), che passano nel file convertito e che l'utente può modificare
- i file audio che arrivano nelle cartelle sorvegliate scelte dall'utente
- i file che l'app crea o modifica su richiesta dell'utente: i file convertiti, quelli esportati dallo Studio e quelli di cui l'utente salva i tag
- le preferenze e i preset dell'app (vedi "Conservazione dei dati")

## Raccolta dei dati

Lo sviluppatore non raccoglie, non riceve, non trasmette, non vende e non condivide dati dell'utente. Tonalis non comunica con alcun server, né dello sviluppatore né di terze parti.

Tutti i dati restano sul Mac dell'utente.

## File audio e video

Misure di loudness, picco e silenzi, forma d'onda e ascolto nello Studio vengono calcolati sul Mac.

I file vengono scritti su disco solo quando l'utente lo chiede:

- **Conversione**: il file convertito viene scritto accanto all'originale o nella cartella scelta, senza mai sovrascrivere file esistenti.
- **Studio**: per l'ascolto del risultato (lato B) Tonalis prepara una copia convertita in una cartella temporanea all'interno del contenitore dell'app; il file definitivo viene scritto solo con "Esporta…", nella destinazione scelta.
- **Tag**: con «Salva nel file» o «Salva» Tonalis riscrive i tag (titolo, artista, copertina…) nel file scelto dall'utente, senza toccare l'audio. Il nuovo file viene preparato in una cartella temporanea del contenitore dell'app e poi copiato al posto del vecchio; una copia dell'originale resta nel contenitore per «Ripristina l'originale» e viene eliminata alla chiusura dello Studio o dell'app. I tag non vengono cercati né inviati in rete.
- **Audio dei video**: quando serve, l'audio viene prima estratto in un file temporaneo all'interno del contenitore dell'app, poi convertito.
- I file temporanei vengono eliminati al termine della conversione o alla chiusura dello Studio.

## Cartelle sorvegliate

Se l'utente aggiunge una cartella sorvegliata, Tonalis controlla i file che vi arrivano mentre l'app è aperta e li converte con il preset scelto per quella cartella. Per capire quando la copia di un file è finita, Tonalis ne guarda dimensione e data di modifica.

Dopo la conversione, a seconda dell'opzione scelta dall'utente per quella cartella, gli originali restano dove sono, vengono spostati in una sottocartella o vengono messi nel Cestino dell'utente. Tonalis non elimina mai definitivamente un file.

## Componenti di terze parti

Tonalis non contiene SDK di analytics, pubblicità, crash reporting o altri servizi esterni. Per leggere e scrivere i file audio usa:

- **LAME** (licenza GNU LGPL), incluso nell'app ed eseguito localmente sul Mac, per creare i file MP3
- **Core Audio** e **AVFoundation**, i framework di sistema di macOS, per tutti gli altri formati

Nessuno dei due comunica con la rete.

## Permessi del dispositivo

Tonalis funziona all'interno della sandbox di macOS e può accedere solo ai file e alle cartelle che l'utente sceglie esplicitamente, trascinandoli, aprendoli o selezionandoli in un pannello di sistema.

Alcune funzioni hanno bisogno dell'accesso a una cartella intera: salvare i file convertiti accanto agli originali o in una cartella di destinazione, sorvegliare una cartella. In questi casi Tonalis lo chiede con un pannello di sistema. Le cartelle autorizzate sono elencate in Impostazioni › Permessi, da cui si possono rimuovere o aggiungere in anticipo.

Per ricordare le cartelle autorizzate dopo un riavvio, l'app salva un riferimento di sicurezza (security-scoped bookmark).

"Apri Tonalis all'accesso", spenta per impostazione predefinita, registra l'app tra gli elementi di login di macOS; si spegne dalle Impostazioni dell'app o da Impostazioni di Sistema › Generale › Elementi login.

Se l'opzione «Avvisa quando la conversione è finita» è attiva (lo è per impostazione predefinita), alla prima conversione Tonalis chiede il permesso di mostrare notifiche. Le notifiche sono create sul Mac dall'app stessa (quanti file sono pronti e quanti non sono riusciti) e non passano da alcun server; il permesso si cambia in Impostazioni di Sistema › Notifiche.

Tonalis non richiede l'accesso a rete, fotocamera, microfono, contatti, calendari, posizione, libreria Foto, libreria Musica o autenticazione biometrica.

## Condivisione dei dati

Tonalis non condivide dati dell'utente con lo sviluppatore o con terze parti, per nessuna finalità: analytics, pubblicità, profilazione o tracciamento.

## Dove restano i dati e come cancellarli

L'app salva localmente sul Mac, nel proprio contenitore:

- le preferenze (`UserDefaults`): preset scelto, tema, lingua, destinazione dei file, numero di conversioni contemporanee, icona nella barra dei menu, formato e qualità scelti nella finestra, avvio automatico o manuale, notifiche a fine lavoro
- le cartelle sorvegliate con le loro opzioni, e le cartelle autorizzate, come riferimenti di sicurezza
- i preset creati o modificati dall'utente, in un file nella cartella Application Support dell'app

Per cancellarli:

- I file convertiti ed esportati fanno parte dei file dell'utente e restano anche dopo la disinstallazione dell'app.
- Le cartelle sorvegliate si tolgono in Impostazioni › Cartelle sorvegliate.
- Le cartelle autorizzate si rimuovono in Impostazioni › Permessi.
- I preset dell'utente si eliminano in Impostazioni › Preset.
- Gli originali messi nel Cestino da una cartella sorvegliata si recuperano dal Cestino finché non viene svuotato.
- I tag salvati in un file si annullano con «Ripristina l'originale» finché lo Studio o l'app restano aperti; dopo, si cambiano di nuovo come qualsiasi tag.
- La disinstallazione dell'app rimuove preferenze, preset e riferimenti, nei limiti del comportamento del sistema operativo.

Poiché lo sviluppatore non riceve né conserva alcun dato, non può accedere, correggere o cancellare i dati dell'utente per suo conto.

## Minori

Tonalis non è rivolta specificamente ai minori e non raccoglie dati personali di alcun utente, minori compresi.

## Sicurezza

L'app si affida ai meccanismi di sicurezza di macOS: App Sandbox, Hardened Runtime e i permessi di accesso ai file concessi dall'utente.

Nessun metodo di archiviazione su dispositivo può essere garantito come completamente sicuro.

## Modifiche a questa informativa

Questa Informativa sulla Privacy può essere aggiornata nelle future versioni dell'app. L'ultima versione dovrebbe essere resa disponibile all'URL pubblico della privacy policy usato in App Store Connect.

## Contatti

Sviluppatore / Editore: `dimpemekug`

Email di supporto: [dimpemekug.app@gmail.com](mailto:dimpemekug.app@gmail.com)
