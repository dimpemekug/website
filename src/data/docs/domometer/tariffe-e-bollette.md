---
title: "Tariffe e bollette"
description: "Tariffe in DomoMeter: prezzo unico, per fasce o a scaglioni, quote fisse, quota potenza, accise e IVA, cicli di fatturazione ed elenco delle bollette."
project: "domometer"
order: 5
section: "Funzionalità"
---

## Dove si imposta la tariffa

La tariffa appartiene a ogni utenza: si imposta in **Impostazioni**, toccando l'utenza, nella sezione **Tariffa** dell'editor. Serve a stimare la bolletta: se la lasci vuota, DomoMeter mostra solo i consumi.

I prezzi si scrivono nell'unità mostrata dall'utenza (per esempio €/m³ o €/L per l'acqua) e nella valuta scelta in **Impostazioni › Generale › Valuta**. Se cambi l'unità, l'editor converte da sé prezzi e soglie.

---

## Il prezzo

Alla voce **Prezzo** scegli tra:

- **Unico**: un prezzo per unità consumata.
- **A scaglioni**: prezzi diversi per blocchi di consumo (vedi sotto).

Se l'utenza ha le **fasce orarie** attive, al posto di questa scelta compaiono tre prezzi, uno per F1, F2 e F3. Fasce e scaglioni non si combinano.

### Scaglioni
Ogni riga è uno scaglione: **Fino a** una soglia, con il suo prezzo. L'ultima riga vale per tutto quello che sta **Oltre**; se c'è una sola riga si chiama **Tutto**. Con **Aggiungi scaglione** inserisci una riga prima dell'ultima, con il segno meno la togli. Un prezzo zero serve per le unità gratuite.

Sotto le righe:

- **Scaglioni calcolati su**: **Bolletta**, se le soglie ripartono a ogni bolletta, oppure **Anno solare**, se si contano sul consumo dall'inizio dell'anno (com'è per gas e acqua in Italia). Con l'anno solare, una bolletta che inizia quando hai già superato la prima soglia parte dal secondo scaglione.
- **Metodo**: **Ogni scaglione al suo prezzo** fa pagare ogni blocco al suo prezzo; **Tutto al prezzo raggiunto** fa pagare tutto il consumo al prezzo dell'ultimo scaglione raggiunto.
- **Altra tabella oltre una soglia** (solo con gli scaglioni sulla bolletta): se il consumo della bolletta supera la **Soglia della bolletta**, tutta la bolletta usa una seconda serie di scaglioni. È il caso di alcune tariffe indiane, dove sopra un certo consumo cambiano tutti i prezzi.

Quando modifichi un'utenza che ha già delle letture, sotto gli scaglioni compare un'**anteprima**: «Con 462 kWh nell'ultima bolletta: 0,00 € + 235,00 € + 210,00 € = 445,00 €». Così puoi confrontare gli scaglioni con una bolletta vera mentre li scrivi.

---

## Quote fisse, accise e IVA

- **Quota fissa**: un importo **al giorno**, **al mese** o **all'anno**, da scegliere alla voce **Quota fissa per**. Ogni mese della bolletta conta la quota intera se è mensile, un dodicesimo se è annua, i suoi giorni se è giornaliera.
- **Potenza impegnata** e **Quota potenza**: solo per le utenze misurate in kWh. La quota potenza è un importo per kW all'anno, moltiplicato per la potenza impegnata.
- **Accise a scaglioni**: si aggiungono a qualsiasi prezzo (unico, per fasce o a scaglioni). Le soglie si contano sempre sul consumo dell'anno solare e ogni blocco paga il suo prezzo. Un'accisa uguale per ogni unità è un solo scaglione **Tutto**.
- **IVA in percentuale**: si applica a consumi, quote fisse e accise. Lasciala vuota se i prezzi la comprendono già.

---

## Cicli di fatturazione

Alla voce **Fatturazione** scegli ogni quanto arriva la bolletta: **Mensile**, **Bimestrale**, **Trimestrale**, **Quadrimestrale**, **Semestrale** o **Annuale**.

Di norma le bollette seguono i mesi di calendario: un bimestre va da gennaio a febbraio, da marzo ad aprile e così via. Se la tua bolletta parte in un altro giorno, per esempio «ogni due mesi dal 21», attiva **Inizia in un giorno preciso** e indica il **Primo giorno di una bolletta**: una qualsiasi, anche vecchia, basta a fissare il giorno e il ritmo. Sotto l'interruttore l'editor mostra le date della bolletta in corso.

Il ciclo vale per l'utenza: luce, gas e acqua possono avere ritmi diversi. La stima della bolletta in Home, il **budget** (una spesa massima per bolletta), la previsione e i confronti seguono il ciclo scelto.

---

## Bollette e intervalli in Statistiche

Nella schermata **Statistiche**, la sezione **Bollette** elenca le ultime sei bollette dell'utenza scelta nel grafico, dalla più recente: date, consumo e costo, con il segno **In corso** su quella aperta. Toccane una per il dettaglio (su Android si apre in un pannello):

- **Periodo** e **Consumo** (su iOS anche per fascia, se le fasce sono attive); per la bolletta in corso il consumo arriva fino all'ultima lettura;
- **Scaglioni**: le unità di ogni blocco, il prezzo e il costo, come li stampa il fornitore; se si è applicata l'altra tabella, una nota lo dice;
- **Costo**: **Consumi**, **Accise**, **Quota fissa**, **IVA** e **Totale**; per la bolletta in corso anche la **Stima a fine bolletta**.

Con **Intervallo personalizzato** scegli due date qualsiasi (**Dal**, **Al**, entrambi i giorni compresi) e vedi il consumo di ogni utenza in quel periodo, ripartito giorno per giorno tra le letture. Il costo comprende solo i consumi, non la quota fissa. Su iOS è una pagina che si apre sotto le bollette; su Android è una scheda in Statistiche.

---

## Come si calcola la stima

- **In Home**, la stima della bolletta mostra la spesa maturata nel ciclo in corso e dove arriverà al ritmo attuale; la quota fissa è conteggiata per intero. Con gli scaglioni compare anche lo scaglione raggiunto e quante unità mancano al prossimo, per esempio «Scaglione 2 · 38 kWh al prossimo».
- **Con gli scaglioni** la stima non cresce in linea retta: DomoMeter proietta prima il consumo a fine bolletta e poi lo prezza, così si vede quando stai per entrare in uno scaglione più caro.
- **Spesa mensile**: il grafico di Statistiche ripartisce il costo di ogni bolletta sui mesi in proporzione al consumo, così la somma dei mesi coincide con le bollette.
- **Storico tariffe**: ogni tariffa vale per i mesi che ha coperto, così cambiare fornitore non riscrive quanto sono costati i mesi passati. Scaglioni, unità della quota fissa, quota potenza e IVA si cambiano solo nell'editor dell'utenza; nello storico una tariffa a scaglioni compare come «A scaglioni (n)».

Le tariffe non sono precaricate: prezzi e soglie cambiano da paese a paese e da fornitore a fornitore, e si copiano dalla propria bolletta.
