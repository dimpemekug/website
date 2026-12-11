---
title: "Comandi Rapidi e Siri"
description: "Le azioni di Portus per Comandi Rapidi: aprire un server, caricare file, scaricare un file ed elencare una cartella, con le frasi da usare con Siri."
project: "portus"
order: 10
section: "Sistema"
---

Portus aggiunge quattro azioni all'app Comandi Rapidi. Il server si sceglie tra quelli salvati, cercandolo per nome o indirizzo. Ogni azione apre la sua connessione e la chiude alla fine.

| Azione | Parametri | Risultato |
| :--- | :--- | :--- |
| **Apri server** | Server; **Cartella** (facoltativa) | Apre Portus su quel server e in quella cartella |
| **Carica file** | **File**; Server; **Cartella** (facoltativa; viene creata se manca); **Sostituisci i file con lo stesso nome** (spenta all'inizio) | I percorsi dei file scritti sul server |
| **Scarica file** | Server; **Percorso** | Il file, da passare all'azione successiva. Le cartelle non si scaricano |
| **Elenca cartella** | Server; **Cartella** (facoltativa) | I nomi di file e cartelle; le cartelle vengono prima e finiscono con `/` |

- Cartelle e percorsi sono relativi alla cartella iniziale del server, a meno che comincino con `/`. Lasciati vuoti indicano la cartella iniziale.
- Con **Sostituisci i file con lo stesso nome** spenta, un file che esiste già viene caricato con un nome libero.
- Solo **Apri server** porta Portus in primo piano; le altre lavorano in background.

## Con Siri

Puoi usare queste frasi, con il nome di un server salvato:

- «Apri *server* in Portus» o «Collegati a *server* con Portus»
- «Carica su *server* con Portus»
- «Scarica da *server* con Portus»

**Elenca cartella** non ha una frase per Siri: si usa dentro un comando rapido.

Le azioni non chiedono il Face ID dei server bloccati (vedi [Blocco e server fidati](/progetti/portus/docs/blocco-e-server-fidati)).
