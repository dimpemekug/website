---
title: "Impostazioni"
description: "Tutte le impostazioni di OmniPeer: tema e lingua, cartella di download, stop del Mac e notifiche, porte, apertura automatica, limiti di velocità e reti P2P."
project: "omnipeer"
order: 8
section: "Riferimento"
---

Le impostazioni si aprono con **OmniPeer › Impostazioni…** (<kbd>⌘</kbd> <kbd>,</kbd>) o dal riquadro della [barra dei menu](/progetti/omnipeer/docs/barra-dei-menu). Hanno quattro schede.

## Generale

| Impostazione | Valore iniziale | Note |
|---|---|---|
| Tema | Sistema | Sistema, Chiaro o Scuro |
| Lingua | Sistema | italiano o inglese; si applica riaprendo l'app, con **Riapri ora** |
| Cartella di download | Download | **Scegli...** apre il Finder; si salva solo una cartella che esiste e in cui si può scrivere |
| Previeni lo stop/sleep del Mac durante i download attivi | attiva | il Mac non va in stop finché c'è un download in corso |
| Mostra notifica di sistema al completamento di un file | attiva | la notifica è generata sul Mac |
| Controlla automaticamente gli aggiornamenti | attiva | una volta al giorno; **Controlla ora** cerca subito |

## Aggiornamenti

OmniPeer si aggiorna con Sparkle: quando c'è una versione nuova mostra le novità e la installa con un clic, poi si riapre; i trasferimenti riprendono da soli. Oltre al controllo automatico, puoi cercare una versione nuova con **OmniPeer › Controlla aggiornamenti…** o con **Controlla ora** nella scheda Generale. L'elenco delle versioni e i file arrivano da GitHub: vedi l'[informativa sulla privacy](/progetti/omnipeer/privacy/).

## Connessione e porte

| Impostazione | Valore iniziale |
|---|---|
| Porta TCP eD2k | 4662 |
| Porta UDP Kad | 4672 |
| Porta BitTorrent | 6881 |
| Usa UPnP, NAT-PMP o PCP per aprire automaticamente le porte sul router | attiva |

Le porte devono essere diverse tra loro e comprese tra 1 e 65535: finché una non è valida, nessuna viene salvata. Se una porta è già occupata da un'altra app, il motore parte lo stesso su una libera e lo segnala qui, in **Avvisi del motore P2P**.

Vedi [Porte e router](/progetti/omnipeer/docs/porte-e-router).

## Banda

**Velocità massima di download** e **Velocità massima di upload**, in KB/s; 0 vuol dire nessun limite (il valore iniziale). Il limite di download vale solo per BitTorrent: la rete eD2k non ne prevede uno. Il limite di upload su BitTorrent è una velocità precisa; su eD2k riduce solo il numero di slot, cioè quanti client scaricano da te insieme. I limiti si applicano subito.

## Reti P2P

| Impostazione | Valore iniziale |
|---|---|
| Abilita la rete Kademlia (Kad DHT) | attiva |
| Abilita BitTorrent DHT (rete senza tracker) | attiva |
| Abilita lo scambio di peer (PEX) | attiva |
| Preferisci connessioni cifrate (contro i rallentamenti dell'ISP) | attiva |

Le connessioni cifrate usano la cifratura del protocollo BitTorrent (MSE/PE): rendono più difficile per l'operatore riconoscere e rallentare il traffico, ma non nascondono il tuo indirizzo IP agli altri peer.

## Riavviare il motore

Porte, apertura automatica e reti valgono dall'avvio del motore `omnipeerd`. Quando ne cambi una, in fondo alla finestra compare la barra «Alcune modifiche si applicano riavviando il motore P2P» con il pulsante **Riavvia motore**. I trasferimenti riprendono da soli dopo il riavvio. La cartella di download, i limiti di velocità, il tema e le notifiche non richiedono il riavvio.

Se il motore si ferma e non riparte, la barra di stato dice «Motore P2P fermo» e la stessa barra delle Impostazioni mostra il motivo; **Riavvia motore** lo fa ripartire. Se la cartella di download non è più disponibile, per esempio perché il disco è scollegato, i file vanno nella cartella Download e OmniPeer lo segnala.

## Dove sono i dati

- Preferenze: nel dominio `com.dimpemekug.omnipeer` delle preferenze di macOS.
- Trasferimenti, server e stato di Kad: nella cartella `~/Library/Application Support/OmniPeer`.
- File scaricati: nella cartella di download scelta.

Per cancellare tutto, elimina i trasferimenti dall'elenco, chiudi OmniPeer ed elimina la cartella e le preferenze. I file scaricati restano dove sono.
