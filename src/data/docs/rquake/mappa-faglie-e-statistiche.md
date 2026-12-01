---
title: "Mappa, faglie e statistiche"
description: "La mappa degli epicentri di rQuake, con raggruppamenti, faglie attive e confini delle placche, e la scheda Statistiche con i suoi grafici."
project: "rquake"
order: 4
section: "Guide d'uso"
---

## La mappa

La scheda **Mappa** mostra gli eventi dell'elenco, con gli stessi filtri. Ogni epicentro è un cerchio colorato e dimensionato secondo la magnitudo; gli eventi dell'ultima ora pulsano. I cerchi troppo vicini sullo schermo si uniscono in un gruppo con il numero di eventi: toccandolo la mappa si avvicina alla zona.

Toccando un evento si apre la sua scheda in un pannello, a metà schermo o a tutto schermo, mentre la mappa resta utilizzabile.

I pulsanti in alto:

- **Centra**: torna alla vista dell'area scelta (Italia, mondo, posizione o luogo);
- **Stile mappa**: passa dalla mappa standard a quella ibrida con il satellite, e viceversa;
- **Faglie e placche**: mostra o nasconde i dati tettonici;
- a destra, il pulsante della posizione di MapKit.

In basso c'è la legenda dei colori per magnitudo.

## Faglie e placche

Con **Faglie e placche** attivo la mappa disegna:

- i **confini delle placche** dal modello PB2002 (Bird, 2003), con le zone di subduzione tratteggiate;
- le **faglie attive** dal catalogo GEM Global Active Faults, colorate per tipo: **Normale**, **Inversa**, **Trascorrente**.

Le faglie compaiono solo da vicino: finché la mappa è troppo ampia, la legenda dice **Avvicina per le faglie**. I dati sono inclusi nell'app, semplificati per la mappa, e non serve la rete per vederli. Mostrano dove ci sono faglie note, non dove avverrà un terremoto.

## Statistiche

La scheda **Statistiche** riassume l'area e il periodo scelti nell'elenco. In cima ci sono gli stessi filtri dell'elenco (area, magnitudo, periodo), che si possono cambiare anche da qui. Poi:

- riquadri con **Eventi totali**, **Magnitudo max**, **Magnitudo media**, **Profondità media**, **Eventi M ≥ 3** e **Al giorno (media)**;
- **Rispetto al solito**: gli eventi al giorno del periodo confrontati con la media dei 90 giorni precedenti, con gli stessi filtri. Un'etichetta dice se l'attività è **Sotto la media**, **Nella norma** (tra 0,67 e 1,5 volte la media), **Sopra la media** (fino a 3 volte) o **Molto sopra la media**. Una sequenza o uno sciame alzano il numero degli eventi: da solo non indica che stia per arrivare una scossa forte;
- **Eventi al giorno**, un grafico a barre colorate per classe di magnitudo, con la linea tratteggiata della media; toccando una barra si legge il numero di eventi di quel giorno;
- **Magnitudo nel tempo**, un grafico a punti: toccando un punto compare l'evento, che si apre con un altro tocco;
- **Distribuzione per magnitudo**, il numero di eventi per classe;
- **I più forti del periodo**, che si aprono con un tocco.

Se il periodo non ha eventi, la scheda lo dice e resta vuota.
