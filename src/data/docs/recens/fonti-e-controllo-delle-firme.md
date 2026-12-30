---
title: "Fonti e controllo delle firme"
description: "Da dove Recens prende gli aggiornamenti (Mac App Store, Homebrew, Sparkle, catalogo) e quali controlli fa sulla firma prima di sostituire un'app."
project: "recens"
order: 3
section: "Aggiornamenti"
---

Per ogni app Recens sceglie una fonte e la scrive sotto il nome.

| Fonte | Come la riconosce | Come controlla | Come aggiorna |
|---|---|---|---|
| **App Store** | La ricevuta dello store dentro l'app | Chiede ad Apple la versione disponibile | Apre lo store, oppure usa `mas` |
| **Homebrew** | L'app appartiene a un cask installato | `brew outdated` | `brew upgrade` |
| **Sparkle** | L'app dichiara l'indirizzo dei propri aggiornamenti | Legge l'elenco delle versioni da quell'indirizzo | Scarica, controlla la firma e sostituisce l'app |
| **Catalogo di Homebrew** | App senza altra fonte, presente nel catalogo | Confronta la versione con quella del catalogo | La installa con Homebrew |

Le app che non rientrano in nessun caso restano in elenco senza controllo: si aggiornano da sole o le aggiorni tu a mano.

Ogni fonte si spegne in **Impostazioni › Aggiornamenti**, o nella colonna a destra della pagina Aggiornamenti. Una fonte spenta non viene contattata; le sue app restano nell'elenco.

## I controlli prima di installare un aggiornamento Sparkle

Prima di sostituire l'app, Recens verifica che la copia scaricata:

- sia la stessa app, con lo stesso identificativo;
- sia **più nuova** di quella installata: non si torna mai indietro per sbaglio;
- abbia la firma EdDSA giusta, se l'app dichiara una chiave;
- sia firmata dallo **stesso sviluppatore** della copia che hai, con un certificato che Apple non ha revocato.

Se un controllo non passa, non cambia nulla e Recens dice il motivo. Quando un'app non ha né una chiave EdDSA né la firma di uno sviluppatore, l'aggiornamento non si può verificare e non si installa.

Le app di Homebrew seguono i controlli di Homebrew, quelle dell'App Store i controlli di Apple.

## Rilasci graduali e versioni beta

Alcuni sviluppatori distribuiscono una versione un po' alla volta. Nei controlli automatici Recens rispetta il turno del Mac; se il controllo lo chiedi tu, la versione compare subito. Gli aggiornamenti segnati come critici compaiono sempre.

**Versioni beta** aggiunge il canale beta di Sparkle, per le app che lo hanno. È spenta all'inizio.

## App Store con mas

`mas` è uno strumento a riga di comando per il Mac App Store. In **Impostazioni › Aggiornamenti**, **Installa «mas»** lo installa con Homebrew e accende **Aggiorna con «mas» invece di aprire l'App Store**; se lo hai già, accendi tu l'opzione. macOS chiede la password di amministratore quando parte un aggiornamento. Le app per iPhone e iPad si aprono comunque nello store.

## App dell'amministratore

Un'app installata da un pacchetto può appartenere all'amministratore del sistema. Per aggiornarla con Sparkle serve l'**aiuto con privilegi**, da attivare in **Impostazioni › Avanzate**: vedi [Impostazioni e permessi](/progetti/recens/docs/impostazioni).
