---
title: "App installate e adozione"
description: "L'elenco delle app installate in Recens: spazio, ultimo utilizzo, filtri per fonte, app inutilizzate e passaggio a Homebrew delle app installate a mano."
project: "recens"
order: 4
section: "Le tue app"
---

**App installate** elenca le app trovate in `/Applications`, in `~/Applications` e nelle cartelle che aggiungi in **Impostazioni › App**, anche su dischi esterni.

## L'elenco

Per ogni app vedi la fonte degli aggiornamenti, la versione, la dimensione e l'ultimo utilizzo secondo Spotlight. Le etichette segnalano se è aperta, se è basata su Electron e se l'aggiornamento è critico.

- Un clic su **Nome**, **Dimensione** o **Ultimo utilizzo** ordina l'elenco.
- I pulsanti nella barra in alto passano da **Elenco** a **Griglia**.
- **Ricalcola spazio** misura di nuovo le app.
- I filtri dividono le app per fonte; a parte ci sono **Adottabili** e **Inutilizzate**, cioè quelle non aperte da più di 90 giorni.

Con le caselle, o con <kbd>⌘</kbd> clic e <kbd>⇧</kbd> clic, scegli più app. Con **Scegli** basta un clic su ognuna, anche in griglia. Il menu **…** e la barra in basso agiscono su tutte insieme: le aggiorni o le [disinstalli](/progetti/recens/docs/disinstallare-e-tornare-indietro).

## I dettagli

Il pulsante **Dettagli** apre una colonna con tre schede: **Dettagli** (descrizione, posizione, architettura, firma, notarizzazione), **Note di rilascio** e **Cronologia** dell'app, da cui si ripristina anche una versione precedente.

La descrizione arriva dall'App Store, dalla pagina del progetto su GitHub o dal sito dell'app. Se è in un'altra lingua si può tradurre sul Mac.

## Adottare un'app in Homebrew

Un'app scaricata dal sito dello sviluppatore spesso esiste anche in Homebrew. Adottarla vuol dire affidarla a Homebrew, che da lì in poi la aggiorna con le altre. Serve Homebrew installato.

- Se la versione è la stessa, **Adotta** lascia l'app com'è.
- Se Homebrew ne ha una più nuova, l'adozione installa quella al posto della tua e conserva una copia della versione attuale.
- Se la tua è più nuova di quella di Homebrew, l'adozione non è possibile finché Homebrew non la raggiunge.
- Le app che Homebrew installa con un pacchetto non si possono adottare.

**Adotta tutte**, nel filtro **Adottabili**, le mette in coda insieme.
