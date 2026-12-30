---
title: "Pulizia del disco"
description: "Come funziona la pulizia del disco di Recens: i tre livelli di rischio, cosa è scelto in partenza, cosa va nel Cestino e come proteggere un elemento."
project: "recens"
order: 8
section: "Pulizia"
---

In **Pulizia del Mac › Disco** premi **Avvia scansione**. La scansione legge soltanto: non elimina niente e si può annullare. La barra mostra la percentuale e la categoria che Recens sta misurando.

## I tre livelli

| Sezione | Cosa contiene | Cosa è scelto in partenza |
|---|---|---|
| **Rigenerabile** | Cache delle app e dei browser, registri, file temporanei, cache degli strumenti di IA, allegati aperti da Mail, download di Homebrew, file di sviluppo | Solo ciò che quasi certamente non serve più |
| **Da verificare** | Installer in Download, versioni conservate da Recens, Cestino | Solo gli installer di app già installate o fermi da più di 30 giorni |
| **File personali** | Backup di iPhone e iPad, archivi di Xcode | Mai niente |

Alcuni esempi di cosa Recens propone da sola:

- le cache delle app **non più installate**; quelle delle app che usi restano, perché possono contenere dati per lavorare offline;
- i registri di oltre 7 giorni e i file temporanei fermi da almeno 3 giorni;
- la cache dei browser **chiusi**: cronologia, cookie e password non si toccano, e un browser aperto si salta sempre;
- la cache di strumenti come Claude Code, Codex e Cursor ferma da almeno un giorno, mai le sessioni o le credenziali.

Le cache di Apple non compaiono.

## Scegliere e pulire

Apri una categoria per scegliere elemento per elemento. **Solo rigenerabili** tiene solo i consigliati della prima sezione; **Ripristina suggerimenti** torna alla scelta iniziale. In basso leggi quanto spazio stai per liberare; **Pulisci** chiede conferma.

Non tutto finisce allo stesso modo:

- cache, registri, file temporanei e versioni conservate si **cancellano subito**;
- installer, allegati di Mail, backup e archivi di Xcode vanno nel **Cestino**, e liberano spazio quando lo svuoti;
- **svuotare il Cestino** non si può annullare. Se scegli questa voce si fa per prima, così quello che la pulizia sposta nel Cestino resta lì.

Subito prima di cancellare, Recens ricontrolla: se nel frattempo un'app è stata aperta o un file è cambiato, lo salta e lo dice.

## Proteggere un elemento

Lo scudo accanto a un elemento lo mette nell'**Elenco protetto**: non sarà mai scelto. L'elenco si gestisce dalla colonna a destra o in **Impostazioni › Pulizia**.

## File di sviluppo

Le categorie per chi sviluppa sono nascoste. In **Impostazioni › Pulizia** accendi **Mostra gli strumenti di sviluppo** per vedere DerivedData, archivi e file di supporto dei dispositivi di Xcode, simulatori e runtime, e le cache di npm, Gradle, Cargo, Dart e altri. Recens non consiglia le cache lente da riscaricare, come quelle di Gradle e Maven, né le due versioni più recenti dei file di supporto dei dispositivi.

## Accesso completo al disco

Alcune cartelle, come la cache di Safari, si leggono solo con l'**Accesso completo al disco**. È facoltativo: senza, Recens mostra quello che riesce a leggere.
