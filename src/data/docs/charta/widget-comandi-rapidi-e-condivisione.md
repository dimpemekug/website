---
title: "Widget, Comandi rapidi e condivisione"
description: "Charta fuori dall'app: widget delle note, Comandi rapidi e Siri, note in Spotlight, Condividi › Charta e Handoff tra Mac, iPhone e iPad."
project: "charta"
order: 13
section: "Con il sistema"
---

Da Charta 1.3 le note dei progetti si raggiungono anche senza aprire l'app. Tutto questo funziona con le cartelle aperte in Charta come progetti (vedi [Cartelle e note collegate](/progetti/charta/docs/cartelle-e-note-collegate)) e resta sul dispositivo.

## Widget

Due widget, sul Mac (scrivania e Centro Notifiche) e su iPhone e iPad (schermata Home):

- **Note recenti**: le ultime note aperte nei progetti, con il nome del progetto. Piccolo, medio e grande; su iPhone e iPad anche rettangolare sulla schermata di blocco.
- **Nota del giorno**: apre la nota di oggi nel progetto usato per ultimo, creandola se manca. Piccolo; su iPhone e iPad anche rotondo sulla schermata di blocco.

Un tocco o un clic apre la nota in Charta. I widget non leggono le cartelle da soli: mostrano ciò che Charta ha visto l'ultima volta che hai aperto o salvato una nota, quindi si aggiornano quando usi l'app.

## Comandi rapidi e Siri

Nell'app Comandi rapidi Charta ha cinque azioni:

| Azione | Cosa fa |
|---|---|
| **Nuova nota** | crea una nota in un progetto, con titolo e testo facoltativi |
| **Aggiungi alla nota del giorno** | aggiunge del testo in fondo alla nota di oggi del progetto, creandola se manca |
| **Aggiungi a una nota** | aggiunge del testo in fondo a una nota |
| **Testo di una nota** | dà il testo Markdown di una nota, da passare ad altre azioni |
| **Apri nota** | apre una nota in Charta |

Le note si scelgono per nome tra quelle dei progetti; la nota del giorno usa la cartella, il nome del file e il modello delle impostazioni del progetto (vedi [Modelli, nota del giorno e versioni](/progetti/charta/docs/modelli-nota-del-giorno-e-versioni)). Tre azioni si avviano anche con Siri, senza preparare nulla: «Aggiungi alla nota del giorno di Charta», «Nuova nota in Charta» e «Apri una nota in Charta».

Se la cartella di un progetto non è più raggiungibile, l'azione lo dice: basta riaprire la cartella in Charta.

## Spotlight

Con **Impostazioni › Generali › Note dei progetti in Spotlight** (accesa all'inizio) le note dei progetti si trovano con la ricerca del sistema, per nome e per testo; un risultato apre la nota in Charta. Spegnendola, Charta svuota il suo indice. Su iPhone e iPad l'opzione sta nella sezione **Spotlight** delle impostazioni.

## Condividi › Charta

Da Safari o da un'altra app, **Condividi › Charta** manda del testo o una pagina web in un progetto:

- **Dove**: **Nota del giorno** (in fondo alla nota di oggi) o **Nota nuova**;
- **Progetto**: uno dei progetti di Charta (l'elenco compare dopo aver aperto almeno una cartella nell'app);
- il titolo della nota nuova, o il **Titolo del collegamento** della pagina nella nota del giorno;
- il testo, che puoi correggere prima di **Aggiungi**.

La pagina web diventa un link Markdown. L'estensione non scrive nella cartella: Charta lo fa appena si apre (sul Mac subito, se è già aperta).

## Handoff

La nota che stai scrivendo passa all'altro dispositivo con Handoff, con il cursore nello stesso punto. Serve che la cartella del progetto sia raggiungibile da entrambi i dispositivi (per esempio in iCloud Drive) e che sia già tra i progetti di Charta su tutti e due: Charta la riconosce dal nome della cartella. Sul Mac funziona anche con un documento aperto di recente.
