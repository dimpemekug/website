---
title: "Scheda dell'evento e intensità stimata"
description: "La scheda di un terremoto in rQuake: dati dell'evento, intensità stimata, impatto USGS, energia, confronto tra le fonti, eventi vicini e condivisione."
project: "rquake"
order: 3
section: "Guide d'uso"
---

## Dati dell'evento

Toccando un terremoto si apre la sua scheda. In alto ci sono la mappa della zona, la classe di magnitudo, il luogo e da quanto tempo è avvenuto. Toccando la mappa si passa alla scheda **Mappa**, centrata sull'evento (non vale per gli eventi dell'archivio).

Subito sotto c'è l'[intensità stimata](#intensità-stimata), poi quattro riquadri:

- **Data e ora** (locale);
- **Profondità**;
- **Coordinate**;
- **Distanza da te**, se la distanza è attiva, altrimenti l'**Ora UTC**.

In fondo, nei **Dettagli tecnici**, ci sono l'ora UTC (quando il riquadro mostra la distanza), la **Magnitudo** con il tipo usato dall'ente (per esempio `ML` o `Mw`), la **Fonte** che ha calcolato l'evento e l'**ID evento**, con la fonte del dato e l'avviso che i dati più recenti possono essere rivisti. Tenendo premuto un valore compare **Copia**.

Le sezioni che seguono compaiono solo quando hanno qualcosa da mostrare.

## Intensità stimata

La sezione **Intensità stimata** dice come il terremoto è stato probabilmente avvertito nella tua posizione (se la distanza è attiva) e nei [luoghi salvati](/progetti/rquake/docs/luoghi-e-avvisi) entro 1000 km. Per ogni punto mostra il grado della **scala Mercalli modificata** in numeri romani, una parola e la distanza, con una frase sugli effetti per il valore più alto.

| Grado | Avvertito | Effetti tipici |
| :--- | :--- | :--- |
| I | Non avvertito | Probabilmente nessuno l'ha avvertito |
| II–III | Debole | Da poche persone a riposo, poi in casa come il passaggio di un camion |
| IV | Leggero | Da molti in casa; vibrano finestre e stoviglie |
| V | Moderato | Da quasi tutti; oggetti instabili possono cadere |
| VI | Forte | Da tutti, spavento; possibili lievi danni |
| VII | Molto forte | Danni moderati agli edifici meno resistenti |
| VIII | Severo | Danni notevoli agli edifici comuni |
| IX–X | Violento, Estremo | Danni gravi e diffusi |

La stima usa solo magnitudo, profondità e distanza, con l'equazione di Allen, Wald e Worden (2012), la stessa che lo USGS usa nelle ShakeMap per una sorgente puntiforme. Non conosce il terreno locale né la direzione della faglia, quindi un valore reale può differire di circa un grado. La stessa stima compare negli avvisi e nelle risposte di Siri.

Se un evento degli ultimi due giorni è stato probabilmente avvertito (grado II o più) da te o in un tuo luogo, sotto compare la sezione **Dopo la scossa**: vedi [Scosse sentite e sicurezza](/progetti/rquake/docs/scosse-sentite-e-sicurezza).

## Impatto stimato

Per i terremoti forti lo USGS pubblica alcune stime sull'impatto, che rQuake mostra nella sezione **Impatto stimato**. Per gli eventi dell'INGV o dell'EMSC le prende dalla soluzione USGS dello stesso terremoto, trovata come in [Altre fonti](#altre-fonti).

- **Segnalato per il rischio tsunami**: lo USGS segnala l'evento ai centri di allerta tsunami, che ne valutano il rischio. Non vuol dire che ci sia stato un maremoto, e può capitare anche per eventi nell'entroterra.
- **PAGER verde, giallo, arancione o rosso**: la stima dello USGS su vittime e perdite economiche, da "Vittime e danni gravi improbabili" (verde) a "emergenza su larga scala" (rosso).
- **Segnalazioni**: quante persone hanno raccontato allo USGS di averlo sentito con il questionario "Did You Feel It?".

**Apri la pagina USGS** porta alla pagina dell'evento sul sito dello USGS. Nell'elenco, gli eventi segnalati per il rischio tsunami o con un livello PAGER sopra il verde hanno una piccola icona accanto al nome.

## L'ho sentito

Il pulsante **L'ho sentito** aggiunge l'evento al diario delle scosse sentite, con quanto era forte e una nota. Dopo, al posto del pulsante, la scheda mostra cosa hai segnato e il collegamento al questionario dell'ente. I dettagli sono in [Scosse sentite e sicurezza](/progetti/rquake/docs/scosse-sentite-e-sicurezza).

## Quanto è forte?

La sezione **Quanto è forte?** traduce la magnitudo in energia:

- l'energia liberata, come quantità di tritolo (in kg, t, kt o Mt);
- il confronto con il terremoto noto più debole e quello più forte più vicini per magnitudo, per esempio "7,9 volte meno di Campi Flegrei 2025 (M 4,6)".

I terremoti di confronto sono Ischia 2017, Campi Flegrei 2025, Emilia 2012, L'Aquila 2009, Friuli 1976, Norcia 2016, Irpinia 1980, Messina 1908, Turchia 2023 e Giappone 2011. Sotto il più debole di questi, il confronto è con un terremoto di un punto di magnitudo in meno.

Ogni punto di magnitudo vale circa 32 volte l'energia. Il confronto è indicativo: i tipi di magnitudo (ML, Mw, mb…) non coincidono del tutto.

## Sequenza

Se l'evento fa parte di una [sequenza](/progetti/rquake/docs/sequenze-e-archivio), un riquadro la riassume e la apre con un tocco.

## Altre fonti

La sezione **Altre fonti** chiede agli altri enti lo stesso terremoto: per ciascuno prende l'evento più vicino entro 90 secondi e 100 km. L'INGV viene interrogato solo per gli eventi nell'area italiana. Con stazioni e metodi diversi magnitudo e posizione possono differire un poco; gli enti che non conoscono l'evento non compaiono.

## Eventi vicini

**Altri eventi entro 50 km** elenca i terremoti del periodo caricato intorno a quello aperto, con la distanza da esso.

## Collegamenti e condivisione

Nella barra in alto:

- **Apri la scheda INGV** (o USGS, EMSC, GEOFON): la pagina ufficiale dell'evento sul sito dell'ente;
- **Apri in Mappe**: l'epicentro in Apple Mappe;
- **Condividi**: un'immagine dell'evento, creata sul dispositivo, con mappa, magnitudo, luogo, ora e profondità, e il collegamento alla pagina dell'ente nel messaggio.

Le stesse azioni si trovano tenendo premuto un evento in qualsiasi elenco, insieme a **Mostra sulla mappa**, **Copia coordinate** e alla condivisione del solo collegamento.
