---
title: "Installazione e ritorno al software Amazon"
description: "Il percorso per installare Lectio sul Kindle: jailbreak, USBNetwork, backup completo, build e installazione; poi aggiornamenti, ritorno ad Amazon e minios."
project: "lectio"
order: 2
section: "Iniziare"
---

Questa pagina riassume il percorso. I comandi esatti, i link ai file da scaricare e i valori da controllare sono in [`INSTALL.md`](https://github.com/dimpemekug/Lectio/blob/main/INSTALL.md) nel repository: seguilo passo per passo e leggilo tutto una volta prima di cominciare.

> **Attenzione**: l'installazione riscrive la partizione di sistema del Kindle. Il backup completo del passo 4 è l'unico modo per tornare al software Amazon: non saltarlo e non perderlo. Lectio è stato provato su un solo esemplare di Kindle 4. Se un passo non va come descritto, fermati.

## Cosa serve

- Un Kindle 4 senza touch (2011, argento), carico oltre il 50%. Il Kindle di 5ª generazione (2012, nero) con Lectio non è provato: vedi il passo 1.
- Un cavo USB.
- Un computer: `INSTALL.md` descrive Windows 10/11 con WSL (Ubuntu); funzionano anche Linux e macOS (su Mac con chip Apple con zig 0.13 e i pacchetti Homebrew indicati nel README).
- Circa 3 GB liberi sul disco e una o due ore.

## Il percorso in otto passi

1. **Controlla il Kindle**: in **Device Info** guarda il numero di serie e la versione del firmware, che deve essere **4.1.x**. `B00E…` è il Kindle 4, l'unico su cui Lectio è stato installato. `9023…` è il Kindle di 5ª generazione: minios era nato per lui e indica la stessa disposizione del disco e gli stessi tasti, ma con Lectio non è mai stato provato, quindi saresti il primo; in ogni caso il controllo del passo 4 ti ferma se il disco è diverso. Con un 4.0.x aggiorna prima a 4.1.4 con l'aggiornamento ufficiale di Amazon. Annota il numero di serie: può servire per la password di root.
2. **Jailbreak**: installa la chiave per sviluppatori del jailbreak per Kindle 4 di MobileRead. Se riesce, nella libreria compare il libro «You are Jailbroken».
3. **USBNetwork**: installa il pacchetto USBNetwork di MobileRead, che fa del cavo USB una rete, e collegati al Kindle con SSH dal computer.
4. **Backup completo**: copia sul Kindle gli strumenti di Lectio, controlla che la disposizione del disco sia quella prevista (se un valore è diverso, **fermati**), poi salva l'intera memoria del Kindle in un file di circa 2 GB e confronta le due impronte SHA-256, che devono essere uguali. Tieni una copia del file fuori dal computer.
5. **Build**: dal ramo `main` del repository o da un tag di versione (`v1.0` è il primo, `v1.1` aggiunge il Trasferimento Wi-Fi) esegui i test e poi `make release` indicando il tuo backup. I tag di minios (`v1.0-bare` … `v1.3-chess`) non sono in questo repository, ma in quello di minios. La prima volta compila anche MuPDF e ci vuole un po'. Il risultato è la cartella `dist/lectio/` (anche come `dist/lectio-release.zip`).
6. **Copia sul Kindle**: con il Kindle in modalità disco, copia `dist/lectio/` nella cartella `lectio-flash` e qualche libro nella cartella `books`.
7. **Installazione**: via SSH avvia `flash.sh install`. Lo script controlla le impronte della release, la dimensione della partizione e la posizione del kernel, poi chiede di scrivere `FLASH`. Scrive il sistema, lo rilegge per confrontarlo, cancella il sistema di diagnostica (Lectio tiene il kernel e il bootloader di Amazon) e riavvia. Finché la scrittura di un'immagine con il ripristino USB non è stata verificata, `flash.sh` rifiuta di scrivere direttamente altre zone della memoria, come il bootloader, i dati di identificazione del Kindle e il kernel di Amazon. Se compare `READ-BACK MISMATCH`, **non riavviare** e chiedi aiuto.
8. **Primo avvio**: Lectio parte sulla Home (Continua a leggere, Libreria, Cartelle, Trasferimento Wi-Fi, Giochi, Impostazioni). La prima volta mostra «Preparo le copertine» mentre crea le copertine dei libri; **Indietro** rimanda le altre a più tardi.

Dopo l'installazione Lectio non ha più USBNetwork né SSH: per parlarci si usa il disco USB. I libri possono arrivare anche con il [Trasferimento Wi-Fi](/progetti/lectio/docs/trasferimento-wi-fi/), che però non installa aggiornamenti.

## Aggiornare Lectio

Non serve SSH:

1. compila la nuova versione con `make release`, dal ramo `main` aggiornato o dal tag della versione, come al passo 5;
2. collega il Kindle e copia il contenuto di `dist/lectio/` in `lectio-flash/`;
3. crea un file vuoto `lectio-flash/DO_INSTALL`, espelli il disco e stacca il cavo.

Quando stacchi il cavo Lectio installa l'aggiornamento e riavvia. Il resoconto è in `lectio-flash/flash.log`.

## Tornare al software Amazon

1. Ricava dal backup le immagini di ripristino con `make restore-images`: sono `p1.img`, `p2.img`, `diags-kernel.img` e `SHA256SUMS`.
2. Copia questi quattro file in `lectio-flash/backup/` sul Kindle.
3. Crea un file vuoto `lectio-flash/DO_RESTORE`, espelli il disco e stacca il cavo.

Lectio riscrive il sistema di Amazon, lo verifica e riavvia nel software originale del Kindle. Il resoconto è in `lectio-flash/flash.log`.

Nelle [Cartelle](/progetti/lectio/docs/libreria-e-cartelle/) `lectio-flash` è protetta: Lectio non la lascia eliminare.

## Se avevi minios

Installa Lectio sopra minios nel solito modo: copia la release in `minios-flash/` e aggiungi `DO_INSTALL`. Al primo avvio Lectio rinomina `minios-flash` in `lectio-flash` e `.minios` in `.lectio`, e tiene posizioni, impostazioni e immagini di ripristino.

## Se qualcosa va storto

| Problema | Cosa fare |
|---|---|
| Schermo vuoto o confuso dopo l'installazione | Collega il cavo USB. Se il disco compare, leggi `.lectio/log.txt`; se serve, torna al software Amazon con `DO_RESTORE`. |
| Un libro senza copertina o con il titolo sbagliato | Elimina `.lectio/covers/` dal computer: le copertine si rifanno al prossimo avvio. |
| Non funzionano né lo schermo né il disco | Serve la modalità di ripristino USB del processore. Sul Kindle 4 ci si entra senza saldature: Kindle spento e collegato al computer, tieni premuto **giù** sul tasto a 5 direzioni, premi l'accensione e tieni giù per circa 15 secondi. Per uscirne tieni premuta l'accensione per circa 20 secondi. Da lì si riscrive il backup con gli strumenti indicati in `INSTALL.md`, un passaggio che con Lectio non è ancora stato provato. |
