---
title: "Progetti e colori"
description: "Progetti in Time Tracker: tariffe orarie, IVA, archiviazione, la pagina di ogni progetto e il calcolo automatico dei colori su Android."
project: "time-tracker"
order: 3
section: "Progetti"
---

## Creare e configurare un progetto

La sezione **Progetti** è il centro organizzativo di Time Tracker:

- **Nome e note**: un titolo chiaro (es. *Restyling e-commerce*, *Consulenza cloud*, *Tesi magistrale*) e note facoltative.
- **Periodo**: date di inizio e fine del progetto, facoltative.
- **Fatturazione**: attivala per impostare la **tariffa oraria** (es. 65 € l'ora) e l'**aliquota IVA** (es. 22%). Per un progetto personale o non retribuito lasciala disattivata: le sue ore non entrano nella quota fatturabile.
- **Archiviazione**: un progetto concluso si può archiviare con **Archivia** e riportare tra gli attivi con **Ripristina**. Un progetto archiviato non compare più tra quelli proposti per le nuove attività e resta fuori dalla Dashboard e dai report PDF e CSV; le sue attività però restano, e la sua pagina le mostra ancora. Subito dopo l'archiviazione o il ripristino compare per qualche secondo **Annulla**.
- **Eliminazione**: eliminando un progetto si eliminano anche le sue ore. Su iOS l'app chiede conferma, perché l'eliminazione non si può annullare; su Android il progetto sparisce subito e **Annulla**, nell'avviso in basso, lo rimette insieme alle sue ore.

L'elenco dei progetti si filtra in **Tutti**, **Attivi** e **Archiviati**, e mostra accanto a ogni progetto le ore registrate.

---

## La pagina del progetto

Toccando un progetto nell'elenco si apre la sua pagina:

- in cima, il nome con il colore e tre totali: **Ore**, **Attività** e, se la fatturazione è attiva, **Ricavi** (*Ricavo* su Android), IVA inclusa;
- sotto, le attività del progetto raggruppate per giorno, con il totale di ogni giornata;
- toccando un'attività la modifichi; con gli scorrimenti la riprendi con il timer o la elimini, come nell'elenco delle attività;
- **Modifica**, in alto, apre l'editor del progetto.

Dall'elenco dei Progetti la pagina mostra tutto lo storico del progetto. Dalla [Dashboard](/progetti/time-tracker/docs/dashboard-fatturazione-ed-export), toccando la riga di un progetto, mostra solo il periodo che stavi guardando, con il suo nome sotto quello del progetto: su iOS si apre in un foglio che si chiude con **Fine**, su Android come una pagina sopra la Dashboard.

---

## Il colore di un progetto

Il colore serve a riconoscere un progetto a colpo d'occhio nelle liste e nei grafici.

- **Su iOS** lo scegli tu da una griglia di colori di sistema nell'editor del progetto.
- **Su Android** non c'è niente da scegliere: **il colore viene calcolato dal nome**.

### Come funziona su Android
1. **Hash FNV-1a**: il nome passa per una funzione FNV-1a scritta apposta (non `hashCode()`), così lo stesso nome dà sempre la stessa tinta.
2. **Luminosità e croma fisse nello spazio CIELAB**: la luminosità percettiva è fissata a L\* 62 e la croma a 78, così nessun progetto risulta più pallido o più acceso dei vicini nei grafici.
3. **Angolo aureo (137,5°)**: se la tinta suggerita dal nome dista meno di 40° da una già usata, viene ruotata dell'angolo aureo finché non trova uno spazio libero. Con molti progetti la soglia si riduce da sola fin dove il cerchio dei colori lo consente.
4. **Colore fissato al primo salvataggio**: mentre scrivi il nome, il pallino accanto al campo cambia colore lettera per lettera; una volta salvato, il colore resta quello. Correggere un refuso nel nome non cambia l'aspetto dei grafici passati.

I progetti già esistenti, compresi quelli importati da un backup, mantengono il colore che hanno.
