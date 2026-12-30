---
title: "Firma a mano e firma digitale"
description: "Come creare e mettere la tua firma a mano con Nabu, firmare un PDF con un certificato in PAdES, anche a lungo termine, e controllare le firme ricevute."
project: "nabu"
order: 8
section: "Moduli e firme"
---

Nabu ha due tipi di firma: quella **a mano**, un'immagine della tua firma messa sulla pagina, e quella **digitale**, fatta con un certificato, che dimostra chi ha firmato e che il file non è cambiato dopo.

## Firma a mano

Sul Mac scegli **Strumenti › Firma…**; su iPhone e iPad tocca **Firma** nella barra in basso (tenendolo premuto scegli **Firma a mano…**). Con **Nuova firma…** la crei in tre modi:

- **Disegna**: con il trackpad o il mouse sul Mac, con il dito o Apple Pencil su iPhone e iPad;
- **Scrivi**: scrivi il tuo nome e Nabu lo mostra in un carattere corsivo installato nel sistema;
- **Da immagine**: la foto o la scansione di una firma su carta bianca, da cui Nabu toglie lo sfondo; su iPhone e iPad la prendi da Foto o con **Scegli file…**.

Puoi tenere più firme. Scegline una e posizionala sulla pagina, poi spostala e ridimensionala come le altre annotazioni.

Con **Sincronizza con iCloud** acceso (lo è all'inizio) le firme sono le stesse su Mac, iPhone e iPad. Passano per l'archivio chiave-valore di iCloud, che ha poco spazio: una firma molto grande (oltre 200 KB) resta sul dispositivo dove l'hai creata, e le impostazioni lo segnalano.

## Firma digitale

Scegli **Firma digitalmente…** (sul Mac nel menu **Archivio**; su iPhone e iPad tieni premuto **Firma** nella barra in basso, oppure **Protezione** nel menu del titolo).

1. **Certificato**: sul Mac scegli un'identità del portachiavi, oppure un **File del certificato (.p12)** con la sua **Password del certificato**. Su iPhone e iPad si usa il file .p12. Il file si legge solo per la firma e non viene salvato.
2. **Motivo** e **Luogo**, facoltativi.
3. **Mostra la firma sulla pagina** (acceso all'inizio) mette in basso a destra della pagina un riquadro con «Firmato digitalmente da…», la data e il motivo. Spento, la firma c'è ma non si vede.

La firma segue lo standard PAdES (livello B-B) e Nabu salva una **copia firmata** a parte, comprese le modifiche non ancora salvate. La copia non ha la password del documento originale. Appena salvata si apre: su iPad in una finestra nuova, su iPhone al posto del documento.

### Firma a lungo termine

Una firma normale si può verificare finché il certificato è valido. Per farla durare oltre, accendi **Aggiungi una marca temporale** nella sezione **Firma a lungo termine** e scegli il **Server della marca temporale**: DigiCert (quello iniziale), Sectigo, GlobalSign, FreeTSA o **Altro server**, con un indirizzo tuo.

Con l'opzione accesa Nabu aggiunge la marca temporale della firma, lo stato dei certificati (dalle risposte OCSP o dalle liste di revoca indicate nei certificati) e una marca temporale dell'intero documento: è il livello PAdES B-LTA. È l'unico caso in cui Nabu si collega a Internet: al server va solo l'impronta della firma, non il documento. L'opzione è spenta all'inizio e Nabu ricorda il server scelto. Se dalle risposte il tuo certificato risulta revocato, Nabu non firma e ti dice da quando, così ne scegli un altro.

### Controllare le firme ricevute

Quando apri un PDF firmato, una capsula sulla pagina e il pannello **Firme del documento** mostrano per ogni firma chi ha firmato, quando e perché, se il contenuto è intatto, se la firma copre tutto il file o se il file è cambiato dopo, la marca temporale, se il certificato viene da un'autorità attendibile e se il file contiene i dati per verificarla senza rete.

Due avvisi segnalano le firme di cui non fidarsi:

- **certificato revocato**, con la data, se i dati di verifica contenuti nel file dicono che il certificato è stato revocato e nessuna marca temporale attendibile prova che la firma c'era già prima. Per questo controllo Nabu usa solo ciò che c'è nel file e non si collega a Internet: senza quei dati non può sapere se il certificato è stato revocato;
- **impronta debole (SHA-1)**, perché una firma fatta con quel vecchio algoritmo potrebbe essere contraffatta.

Un file firmato si apre in **Sola lettura**, per non rompere la firma per sbaglio.

## Cifrare per certificati

In **Password e permessi…** c'è anche **Cifra per certificati…**: invece di una password, il documento si apre solo con la chiave privata delle persone che indichi, scegliendo i loro certificati (file .cer, .crt o .pem). Nabu apre i PDF cifrati in questo modo con le chiavi del portachiavi o di un file .p12. Vedi [Oscurare e proteggere](/progetti/nabu/docs/oscurare-e-proteggere).
