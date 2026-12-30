---
title: "Recens"
seoTitle: "Recens: aggiorna e pulisce le app del Mac"
applicationCategory: "UtilitiesApplication"
seoDescription: "Aggiornamenti di Mac App Store, Homebrew e Sparkle in un'unica lista, con catalogo di app, disinstallazione e pulizia del Mac. Gratuita e senza pubblicità."
description: "Tiene aggiornate le app del Mac: riunisce in un'unica lista gli aggiornamenti di Mac App Store, Homebrew e Sparkle, e aggiunge catalogo, disinstallazione, file residui e pulizia del disco. Gratuita, senza pubblicità né acquisti in-app."
pubDatetime: 2026-12-22T00:00:00+01:00
draft: false
tags: ["macOS", "Homebrew", "aggiornamenti", "pulizia"]
download: "https://github.com/dimpemekug/Recens-releases/releases/latest"
privacyDataTypes: "le preferenze, l'elenco delle app installate, la cronologia di aggiornamenti e disinstallazioni e, per cercare le versioni nuove, gli identificativi delle app inviati ad Apple"
privacyStorageNote: "Preferenze, cronologia, catalogo e versioni precedenti restano sul Mac e nessun dato arriva allo sviluppatore. Per gli aggiornamenti l'app contatta Apple, Homebrew, GitHub e i siti degli sviluppatori, che vedono il tuo indirizzo IP; le fonti si possono spegnere una per una."
privacyUpdatedAt: "22 dicembre 2026"
privacyUrl: "/progetti/recens/privacy/"
---

## Cos'è Recens

Recens tiene aggiornate le app del Mac. Le riconosce da sola, capisce da dove arrivano gli aggiornamenti di ognuna (**Mac App Store**, **Homebrew** o **Sparkle**, il sistema con cui molte app si aggiornano da sé) e mostra tutto in un'unica lista, da cui li installi. Nella stessa finestra ci sono il catalogo delle app di Homebrew, la disinstallazione, la pulizia del disco e qualche strumento per tenere d'occhio il Mac. Il nome è latino: *recens* vuol dire «fresco», «recente».

## Funzionalità principali

- **Un'unica lista**: gli aggiornamenti di tutte le fonti insieme, con versione, e dimensione e novità quando la fonte le pubblica
- **Aggiorna tutto**: mette in coda gli aggiornamenti, dal più piccolo, e li installa uno alla volta; le versioni principali restano da confermare app per app
- **App Store**: Recens apre la pagina dello store, oppure aggiorna con lo strumento `mas`, se lo scegli; con Homebrew lo installa Recens
- **Firma controllata**: un aggiornamento Sparkle si installa solo se la firma corrisponde allo sviluppatore dell'app che hai già, e mai se la versione non è più nuova
- **Ritorno alla versione precedente**: prima di aggiornare con Homebrew o Sparkle, Recens conserva una copia dell'app per 3, 7, 14 o 30 giorni
- **Controlli in sottofondo**: da ogni ora a una volta al giorno, con notifiche; se vuoi, gli aggiornamenti minori di Homebrew si installano da soli quando l'app è chiusa
- **Catalogo di Homebrew**: migliaia di app da sfogliare per categoria, sviluppatore, raccolta e classifica, con le novità degli ultimi 30 giorni e descrizioni da tradurre sul Mac
- **Adozione**: un'app installata a mano può passare a Homebrew, che da lì in poi la aggiorna
- **App installate**: spazio, ultimo utilizzo e provenienza di ognuna, in elenco o a icone, con quelle non aperte da più di 90 giorni
- **Disinstallazione completa**: togli un'app, o più app insieme, con i file collegati, che scegli tu
- **Pulizia del disco**: cache, registri, installer e, per chi sviluppa, i file di Xcode e degli altri strumenti, divisi tra ciò che si rigenera, ciò che va verificato e i file personali
- **File residui**: quello che hanno lasciato le app già tolte, con il motivo per cui Recens lo propone; va nel Cestino e si può rimettere a posto
- **Monitor**: CPU, memoria, GPU, rete, disco, batteria, temperature e ventole, anche nella barra dei menu
- **Elementi di avvio e manutenzione**: spegni o togli ciò che parte con il Mac; quattro rimedi di macOS per problemi precisi, con il comando in chiaro
- **Pacchetti Homebrew**: formule installate, dipendenze non usate, spazio, servizi e controllo dell'installazione
- **Privata**: nessun account e nessun dato inviato allo sviluppatore
- **Nessun abbonamento**: gratuita, senza pubblicità e senza acquisti in-app

Senza Homebrew restano gli aggiornamenti di App Store e Sparkle, la pulizia e gli strumenti; il catalogo si sfoglia, ma per installare serve [Homebrew](https://brew.sh). Una guida in tre passi spiega come installarlo, e Recens lo riconosce senza essere riaperta.

## Piattaforme

**Mac** con chip Apple (Apple silicon) e macOS 15 Sequoia o successivo; non funziona sui Mac con processore Intel. Interfaccia in italiano e in inglese, con tema chiaro e scuro. Recens non è sul Mac App Store, perché la sandbox richiesta dallo store non le permetterebbe di sostituire le altre app: si scarica come immagine disco (DMG) firmata con Developer ID e notarizzata da Apple dalla [pagina delle release su GitHub](https://github.com/dimpemekug/Recens-releases/releases/latest). Le versioni successive arrivano dall'app.
