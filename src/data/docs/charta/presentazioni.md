---
title: "Presentazioni"
description: "Presentare un documento di Charta come diapositive a schermo intero: come si divide, come si avvia e i tasti per muoversi, su Mac, iPhone e iPad."
project: "charta"
order: 11
section: "Condividere"
---

Da Charta 1.3 ogni documento si può mostrare come una serie di diapositive a schermo intero, senza preparare un file a parte: le diapositive vengono dal Markdown che hai già scritto.

## Avviare la presentazione

- **Mac**: **Vista › Presenta** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>↩</kbd>) parte dalla prima diapositiva; **Vista › Presenta da questa diapositiva** (<kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↩</kbd>) da quella dove c'è il cursore.
- **iPhone e iPad**: nel menu **Altro** (…) della barra, **Presenta › Dall'inizio** o **Da questa diapositiva**. Su iPad con una tastiera valgono le stesse scorciatoie del Mac.
- Ovunque: **Presenta** e **Presenta da questa diapositiva** nel riquadro dei comandi.

## Come si divide il documento

- Se il documento ha dei separatori `---` (al primo livello, non dentro una citazione o un elenco), ogni separatore comincia una diapositiva nuova.
- Senza separatori, comincia una diapositiva ogni titolo di livello 1 o 2 (`#` e `##`).

```markdown
# Stazione meteo

Rapporto di novembre

---

## Energia

Il pannello rende la metà con la nebbia.

---

## Prossimi passi

- un secondo pannello
- un riscaldatore per il pluviometro
```

Il front matter non va sulle diapositive. Le note a piè di pagina e la [bibliografia](/progetti/charta/docs/citazioni-e-bibliografia) stanno in un'ultima diapositiva. Le note incorporate con `![[nota]]` compaiono dentro la diapositiva e non ne creano di nuove, anche se contengono dei `---`.

Le diapositive usano lo stile dell'anteprima (**GitHub**, **Carta** o **Compatto**) e il tuo CSS personalizzato, se lo usi (vedi [Esportazione e stampa](/progetti/charta/docs/esportazione-e-stampa)), con formule, diagrammi, immagini e codice colorato. La diapositiva è in formato 16:9 e si ingrandisce fino a riempire lo schermo; su uno schermo verticale, come un iPhone tenuto dritto, diventa verticale. In basso a destra c'è il numero della diapositiva («2 / 5»).

## Muoversi tra le diapositive

| Tasti o gesto | Effetto |
|---|---|
| <kbd>→</kbd> <kbd>↓</kbd> <kbd>↩</kbd> <kbd>Spazio</kbd> | diapositiva dopo |
| <kbd>←</kbd> <kbd>↑</kbd> <kbd>⌫</kbd> | diapositiva prima |
| <kbd>↖</kbd> · <kbd>↘</kbd> | prima e ultima diapositiva |
| <kbd>⎋</kbd> | chiude la presentazione |
| clic (Mac), tocco o scorrimento (iPhone e iPad) | avanti; sul quarto sinistro dello schermo indietro |

Su iPhone e iPad **Fine**, in alto a destra, chiude la presentazione. Sul Mac la presentazione si apre in una finestra a schermo intero.
