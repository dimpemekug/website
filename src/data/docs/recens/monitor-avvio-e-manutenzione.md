---
title: "Monitor, avvio e manutenzione"
description: "Gli strumenti di Recens per il Mac: Monitor di CPU, memoria e temperature, elementi di avvio da spegnere o togliere e quattro rimedi di macOS."
project: "recens"
order: 10
section: "Strumenti"
---

## Monitor

Mostra CPU (con ogni core), memoria, GPU, rete, disco, batteria (cicli e capacità massima), temperature e ventole, aggiornati ogni 2 secondi. I dati che il tuo Mac non ha, per esempio le ventole su un MacBook Air, non compaiono.

Recens legge questi valori solo mentre la pagina è aperta o il Monitor è nella barra dei menu. Per averlo lì accendi **Impostazioni › Aspetto › Mostra il Monitor nella barra dei menu**: accanto all'orologio vedi la percentuale della CPU, e con un clic memoria, GPU, rete, temperatura e batteria.

## Elementi di avvio

La pagina riunisce ciò che parte da solo:

- **Da sistemare**: elementi il cui programma non esiste più. Non possono partire; **Rimuovi tutti** li toglie insieme.
- **Apri al login**: le app che si aprono quando accedi.
- **Il tuo account**, **Tutti gli utenti** e **Sistema**: i servizi in background di terze parti, con l'app a cui appartengono.

L'interruttore spegne un elemento senza toglierlo. Un'app spenta esce dall'elenco di Impostazioni di Sistema, ma Recens la ricorda per riaccenderla. Il cestino toglie l'elemento: il file di un servizio va nel Cestino, mentre un'app resta dov'è e smette solo di aprirsi al login. Per i servizi di sistema macOS può chiedere la password.

Per leggere le app al login Recens usa System Events: la prima volta macOS chiede il permesso di **Automazione**. Le app autorizzate a funzionare in background si gestiscono in **Impostazioni di Sistema › Generali › Elementi login**.

## Manutenzione

Quattro comandi di macOS, ognuno per un problema preciso. Non rendono il Mac più veloce: usali solo se hai quel problema.

| Problema | Rimedio | Password |
|---|---|---|
| Anteprime e miniature non si vedono | Azzera Quick Look | No |
| Le app compaiono doppie in «Apri con» | Ricostruisce il database di Launch Services | No |
| Alcuni siti non si aprono | Svuota la cache DNS | Sì |
| La ricerca non trova i file | Reindicizza Spotlight | Sì |

La reindicizzazione può durare un'ora e nel frattempo rallenta il Mac. Ogni scheda, aperta, mostra il comando esatto, che puoi copiare. Con l'aiuto con privilegi attivo la password non serve.
