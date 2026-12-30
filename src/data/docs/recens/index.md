---
title: "Introduzione a Recens"
description: "Cos'è Recens, l'app che riunisce gli aggiornamenti delle app del Mac: com'è fatta la finestra, cosa succede al primo avvio e cosa serve per usarla."
project: "recens"
order: 1
section: "Iniziare"
---

Recens tiene aggiornate le app del Mac. Cerca le app installate, capisce da dove arrivano gli aggiornamenti di ognuna e li mostra in un'unica lista: Mac App Store, Homebrew e Sparkle, il sistema con cui molte app si aggiornano da sé. Attorno a questo ci sono il catalogo di Homebrew, la disinstallazione, la pulizia del disco e qualche strumento per il Mac.

## La finestra

La barra laterale ha tre blocchi:

- **Sfoglia**: Scopri, Sviluppatori, Categorie, Classifiche, Raccolte e Nuove versioni, cioè il [catalogo di Homebrew](/progetti/recens/docs/catalogo-di-homebrew).
- **Strumenti**: Monitor, Elementi di avvio, Manutenzione e Homebrew.
- **Le mie app**: App installate, Aggiornamenti, Pulizia del Mac e Cronologia.

In fondo ci sono **Impostazioni** e lo stato dell'ultimo controllo, con l'ora del prossimo. Le frecce nella barra in alto tornano alla pagina precedente o vanno a quella successiva.

Chiudere la finestra non chiude Recens, che resta nella barra dei menu. Da lì vedi gli aggiornamenti in attesa, li installi e avvii un controllo.

## Al primo avvio

Recens chiede il permesso per le notifiche, cerca le app in `/Applications` e `~/Applications` e fa subito un controllo degli aggiornamenti. Non installa nulla da sola finché non lo decidi tu. Poi ricontrolla ogni 6 ore; l'intervallo si cambia nelle [impostazioni](/progetti/recens/docs/impostazioni).

## Con o senza Homebrew

[Homebrew](https://brew.sh) è un gestore di pacchetti per macOS, gratuito e a parte. Non è obbligatorio:

| | Senza Homebrew | Con Homebrew |
|---|---|---|
| Aggiornamenti App Store e Sparkle | Sì | Sì |
| Aggiornamenti delle app di Homebrew | No | Sì |
| Catalogo | Si sfoglia | Si sfoglia e si installa |
| Adozione delle app installate a mano | No | Sì |
| Pulizia, residui, Monitor, avvio | Sì | Sì |

### Installare Homebrew

Se Homebrew non c'è, al primo avvio si apre una volta la guida **Installa Homebrew**. Poi la ritrovi con **Installa Homebrew…** nel catalogo, nella pagina Homebrew e in **Impostazioni › Aggiornamenti**.

1. **Scarica** apre nel browser l'installatore ufficiale, `Homebrew.pkg`.
2. Apri il file e segui i passi: macOS chiede la password di amministratore.
3. Torna a Recens, che si accorge da sola di Homebrew e rifà il controllo degli aggiornamenti.

Se preferisci il Terminale, **Usa il Terminale** mostra il comando ufficiale da copiare. Homebrew lo installi sempre tu: Recens non lo fa al posto tuo.

## Cosa trovi nella guida

- [Aggiornare le app](/progetti/recens/docs/aggiornare-le-app) e [Fonti e controllo delle firme](/progetti/recens/docs/fonti-e-controllo-delle-firme)
- [App installate e adozione](/progetti/recens/docs/app-installate-e-adozione), [Disinstallare e tornare indietro](/progetti/recens/docs/disinstallare-e-tornare-indietro)
- [Catalogo di Homebrew](/progetti/recens/docs/catalogo-di-homebrew) e [Pacchetti Homebrew](/progetti/recens/docs/pacchetti-homebrew)
- [Pulizia del disco](/progetti/recens/docs/pulizia-del-disco) e [File residui](/progetti/recens/docs/file-residui)
- [Monitor, avvio e manutenzione](/progetti/recens/docs/monitor-avvio-e-manutenzione)
- [Impostazioni e permessi](/progetti/recens/docs/impostazioni) e [Scorciatoie da tastiera](/progetti/recens/docs/scorciatoie)

## Requisiti

Mac con chip Apple (Apple silicon) e macOS 15 Sequoia o successivo. Recens è gratuita, senza pubblicità né acquisti in-app, non chiede account e non manda dati allo sviluppatore: vedi l'[informativa sulla privacy](/progetti/recens/privacy/). L'interfaccia è in italiano e in inglese.
