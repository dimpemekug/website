---
title: "Impostazioni, USB e giochi"
description: "Le impostazioni di Lectio con i valori predefiniti, la schermata di riposo, lo spegnimento, la batteria, il Kindle come unità USB e i giochi."
project: "lectio"
order: 5
section: "Funzionalità"
---

## Impostazioni

Le **Impostazioni** si aprono dalla Home, scegliendo la voce o premendo **Menu**. Su e giù scelgono una voce, il centro la cambia: le voci sì/no si invertono subito, le altre aprono un elenco di valori. **Indietro** o **Home** tornano alla Home. Le scelte restano salvate in `.lectio/settings`.

| Voce | Valori | Predefinito |
|---|---|---|
| **Lingua** | English, Italiano | English |
| **Vista libreria** | Elenco, Copertine | Elenco |
| **Carattere** | 16, 18, 20, 22, 24, 28, 32 px | 22 px |
| **Tipo di carattere** | Del libro, Con grazie, Senza grazie | Del libro |
| **Allineamento** | Del libro, Giustificato, A sinistra | Del libro |
| **Stile del libro** | sì, no | sì |
| **Margini** | Stretti, Normali, Ampi | Normali |
| **Interlinea** | Originale, Ampia, Molto ampia | Originale |
| **Refresh completo** | Ogni pagina, ogni 3, 6, 10 o 20 pagine | Ogni 6 pagine |
| **Barra di stato** | sì, no | sì |
| **Tempo rimanente** | sì, no (nella barra di stato) | sì |
| **Tasti sinistra/destra** | Capitolo, Pagina | Capitolo |
| **Modalità notte** | sì, no | no |
| **Salvaschermo** | Copertina durante la lettura, Immagine personale, Logo Lectio, Immagini Kindle | Copertina durante la lettura |
| **Sospensione profonda** | sì, no | no |
| **Batteria** | mostra la carica; il centro apre la stima della durata | — |

Le voci del testo sono le stesse del menu **Testo** nel libro: vedi [Lettura](/progetti/lectio/docs/lettura/). La lingua è salvata a parte, in `.lectio/lang`.

## Schermata di riposo

Dopo **un minuto** senza tasti Lectio salva la posizione di lettura e mostra la schermata di riposo scelta in **Salvaschermo**:

- **Copertina durante la lettura**: con un libro aperto, la sua copertina a tutto schermo; altrove, una delle immagini di riposo del Kindle, a caso e mai la stessa due volte di fila. Le immagini sono quelle di Amazon, copiate dal tuo backup durante la build.
- **Immagine personale**: un file `screensaver.png`, `screensaver.jpg` o `screensaver.jpeg` nella radice del disco del Kindle.
- **Logo Lectio**: il nome Lectio con la scritta «Premi un tasto per riattivarlo» (con la sospensione profonda attiva, «Premi accensione per riattivarlo»).
- **Immagini Kindle**: sempre le immagini di riposo del Kindle.

Se l'immagine scelta manca, Lectio prova la tua immagine e poi il logo.

Per tornare a leggere premi un tasto: la pagina torna com'era e il tasto non fa altro. Anche il collegamento del cavo USB chiude la schermata di riposo.

### Sospensione profonda

Con **Sospensione profonda** su **no** (il valore predefinito) il Kindle resta acceso dietro la schermata di riposo, con il processore al minimo: la batteria dura **giorni**, non settimane. Con **sì** il Kindle va in sospensione come fa il software Amazon e si risveglia con il tasto di accensione. È spenta in partenza perché sul Kindle 4 il risveglio senza il gestore di energia di Amazon a volte bloccava il Kindle: se la attivi, fallo sapendo questo rischio. Nel log `.lectio/log.txt` compare `suspend: resumed` o l'errore.

## Spegnimento

Il tasto di **accensione** spegne il Kindle da qualsiasi schermata. Sullo schermo resta «Lectio è spento», con la copertina dell'ultimo libro letto, la carica della batteria e la scritta «Premi il tasto di accensione per riaccenderlo». Premilo di nuovo per avviare Lectio.

## Batteria

La carica compare in alto a destra nelle schermate principali e in Impostazioni › **Batteria**. Il centro su questa voce mostra «Circa … h … min rimanenti» al consumo attuale, «In carica» se il cavo è collegato, oppure «Stima in corso, riprova più tardi».

## Unità USB

Quando colleghi il Kindle a un computer, Lectio salva la posizione e mostra la schermata **USB** («Collegato al computer»), con i formati da copiare (EPUB, PDF, MOBI, TXT, FB2), lo spazio libero, il numero di libri e la carica. Il Kindle compare sul computer come un disco chiamato **Kindle**.

1. Copia i libri nella cartella `books` (vedi [Home, libreria e cartelle](/progetti/lectio/docs/libreria-e-cartelle/)).
2. Espelli il disco dal computer e stacca il cavo.

Lectio torna alla Home, cerca i libri nuovi e prepara le loro copertine. Mentre il cavo è collegato i tasti non fanno nulla. Se nella cartella `lectio-flash` hai messo `DO_INSTALL` o `DO_RESTORE`, a questo punto Lectio installa l'aggiornamento o torna al software Amazon: vedi [Installazione](/progetti/lectio/docs/installazione/).

Con la sospensione profonda attiva, collegare il cavo potrebbe non risvegliare il Kindle: premi l'accensione e la modalità USB parte.

Se colleghi il cavo durante il [Trasferimento Wi-Fi](/progetti/lectio/docs/trasferimento-wi-fi/), Lectio spegne il Wi-Fi e passa alla schermata USB.

## Giochi

Dalla Home scegli **Giochi**: **Sudoku**, **Dama** e **Scacchi**. Le partite restano salvate in `.lectio` e riprendono da dove le avevi lasciate. **Menu** apre il menu del gioco, **Indietro** esce (a Dama e Scacchi prima lascia il pezzo scelto), **Home** torna alla Home.

### Sudoku

- **Difficoltà**: Facile, Medio o Difficile; ogni schema ha una sola soluzione.
- Le frecce muovono il cursore; il centro su una casella che non fa parte dello schema iniziale apre la fila **1–9** e **Cancella**: sinistra e destra scelgono, il centro conferma, Indietro annulla.
- Menu: **Nuova partita**, **Controlla** (segna i numeri sbagliati: «Errori: N» o «Nessun errore finora»), **Mostra conflitti: sì/no**, **Esci**.
- C'è un cronometro: alla fine «Risolto» mostra il tempo impiegato.

### Dama

- **Modalità**: contro il Kindle o 2 giocatori.
- **Difficoltà** contro il Kindle: Facile, Normale (predefinita) o Difficile.
- Il centro prende un pezzo che può muovere; i punti segnano le caselle raggiungibili e il centro su un punto fa la mossa. «Salta ancora» indica una presa multipla.
- Contro il Kindle il menu ha anche **Annulla ultima mossa**.

### Scacchi

- **Forza** del Kindle in Elo: 400, 600, 800, 1000, 1200 (predefinita), 1400, 1600, 1800 o 2000. I valori sono indicativi. Il Kindle pensa al massimo 3 secondi per mossa.
- **Colore**: Bianco o Nero; con il nero la scacchiera si gira.
- Tutte le regole: arrocco, presa en passant, promozione, scacco, scacco matto, stallo, regola delle 50 mosse e materiale insufficiente. Il pedone promuove sempre a donna e la triplice ripetizione non vale patta.
- I punti segnano le mosse possibili del pezzo scelto, l'ultima mossa è segnata sulla scacchiera. Il menu ha **Annulla ultima mossa**.
