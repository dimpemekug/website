---
title: "Dashboard, fatturazione ed export"
description: "Dashboard di Time Tracker: ore per progetto, quota fatturabile e ricavi, periodi passati con le frecce, filtri, report PDF e CSV e backup JSON."
project: "time-tracker"
order: 5
section: "Analisi e Dati"
---

## La Dashboard

La scheda **Dashboard** trasforma le ore registrate in informazioni chiare:

- **Totale in evidenza**: le ore lavorate nel periodo scelto, con sotto le ore **Fatturabile** e i **Ricavi** del periodo.
- **Confronto e andamento**: sotto il totale, la variazione percentuale *rispetto al periodo precedente* (la settimana, il mese o l'anno prima, oppure un intervallo personalizzato della stessa durata subito prima) e un grafico a barre delle ore per giorno, o per mese quando il periodo supera i due mesi. I giorni senza attività restano nel grafico, a zero.
- **Ore per progetto**: una scheda con una riga per progetto, con le ore, la percentuale sul totale e una barra nel colore del progetto. Toccando una riga si apre la [pagina del progetto](/progetti/time-tracker/docs/progetti-e-colori-automatici) con le sole attività del periodo.
- **Quota fatturabile**: separa le ore dei progetti con fatturazione attiva da quelle non fatturabili (es. formazione o attività interne).
- **Ricavi**: per ogni progetto fatturabile, le ore moltiplicate per la tariffa oraria, IVA inclusa.

I progetti archiviati restano fuori dalla Dashboard e dai report finché non li ripristini.

---

## Periodi e filtri

Puoi analizzare i dati scegliendo:
- **Periodi rapidi**: **Settimana**, **Mese** o **Anno**, che partono da quello in corso (la settimana comincia di lunedì);
- **Intervallo personalizzato**: date di inizio e fine a scelta (es. per preparare la fattura di un trimestre);
- **Filtro per progetto**: uno o più progetti, per vedere il monte ore di un singolo cliente.

### Periodi passati

Con Settimana, Mese o Anno, sopra il totale c'è il nome del periodo (es. *novembre 2026*) tra due frecce:
- **‹** passa al periodo precedente, **›** a quello successivo, fino a quello in corso;
- un periodo passato si vede per intero, dal primo all'ultimo giorno, e si confronta con il periodo intero che lo precede;
- quando non sei sul periodo in corso, sotto il nome compare **Torna a oggi**.

Così si ritrova in pochi tocchi, per esempio, il mese da fatturare, senza passare dall'intervallo personalizzato. Con l'intervallo personalizzato le frecce non ci sono.

---

## Esportazione PDF e CSV

Il pulsante di condivisione in alto nella Dashboard esporta il periodo e i filtri che stai guardando:

- **Report PDF**: un riepilogo impaginato del periodo con ore totali, ripartizione per progetto, totali fatturabili e ricavi, e l'elenco delle attività; pronto da allegare a una fattura o da inviare al committente.
- **CSV**: i dati grezzi delle attività, con data, orari di inizio e fine, ore in formato decimale, progetto, titolo, note e indicazione dei totali giornalieri, da aprire in Excel, Numbers o Fogli Google.

---

## Backup e ripristino JSON

Nelle **Impostazioni**:
- **Esporta dati**: crea un file `.json` con tutti i progetti e le attività.
- **Importa dati**: ripristina i dati su qualsiasi dispositivo iOS o Android, senza conversioni.
- **Ripristina i dati di esempio** e **Cancella tutti i dati**, nella sezione **Dati**, per provare l'app o ripartire da zero.
