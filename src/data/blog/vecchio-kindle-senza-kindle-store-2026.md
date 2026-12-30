---
title: "Vecchio Kindle senza Kindle Store: cosa puoi ancora farci"
description: Dal 20 maggio 2026 i Kindle usciti fino al 2012 non accedono più al Kindle Store, ma i libri restano e il lettore può durare anni. Cosa evitare, come caricare libri via USB con Calibre, quali formati legge e quando ha senso un sistema alternativo.
seoDescription: "Kindle del 2012 o precedente senza Kindle Store dal 20 maggio 2026: cosa non fare, come caricare libri via USB con Calibre e quali formati legge."
pubDatetime: 2026-12-03T08:00:00Z
related:
  - smartphone-riparabilita-ecodesign-2026
  - windows-10-fine-aggiornamenti-estesi-2026
  - fumetti-manga-server-komga-kavita-iphone
relatedProjects:
  - lectio
sources:
  - title: "Kindle E-Readers Released in 2012 or Earlier"
    publisher: "Amazon"
    url: "https://www.amazon.com/gp/help/customer/display.html?nodeId=TRXsYxKJr4WTdsVs2P"
  - title: "Amazon to end support for older Kindle devices"
    publisher: "TechCrunch"
    url: "https://techcrunch.com/2026/04/08/amazon-to-end-support-for-older-kindle-devices-2012/"
  - title: "Kindle: Amazon stops direct downloads for USB transfer of e-books"
    publisher: "heise online"
    url: "https://www.heise.de/en/news/Kindle-Amazon-stops-direct-downloads-for-USB-transfer-of-e-books-10281763.html"
  - title: "E-book conversion"
    publisher: "calibre"
    url: "https://manual.calibre-ebook.com/conversion.html"
tags:
  - hardware
  - right-to-repair
  - sustainability
  - open-source
draft: false
---

Dal 20 maggio 2026 Amazon ha chiuso il Kindle Store ai lettori Kindle usciti nel 2012 o prima: niente più acquisti, prestiti o download di libri direttamente dal dispositivo. Lo schermo e-ink, la batteria e i tasti però funzionano come prima, e molti di questi lettori hanno ancora anni di vita davanti. Con qualche accortezza un vecchio Kindle resta un ottimo lettore: basta smettere di pensarlo come una vetrina del negozio e usarlo come un lettore di file.

<figure>
  <img
    src="https://images.unsplash.com/photo-1455541504462-57ebb2a9cec1?w=1200&q=80"
    alt="Un Kindle nero con la pagina di un libro sullo schermo, tenuto accanto a una tazza su un tavolo bianco"
    width="1200"
    height="800"
  />
  <figcaption class="text-center">
    Senza il negozio, un vecchio Kindle legge ancora i libri che gli dai tu.
  </figcaption>
</figure>

## Cosa è cambiato, e per quali modelli

Amazon ha avvisato via email chi usa ancora questi dispositivi e lo ha confermato ad aprile 2026. Tra i modelli interessati ci sono il Kindle originale di prima e seconda generazione, i Kindle DX, il Kindle Keyboard, il Kindle 4 e il Kindle di quinta generazione (quelli senza touch, con il tasto a cinque direzioni), il Kindle Touch e il primo Kindle Paperwhite.

1. **Smette di funzionare il negozio.** Dal dispositivo non si comprano, non si prendono in prestito e non si scaricano più libri.
2. **Restano i libri già scaricati.** Tutto quello che è sul Kindle si continua a leggere.
3. **La libreria acquistata non sparisce.** I libri comprati restano nell'account e si leggono dall'app Kindle, da Kindle for Web o da un Kindle più recente.
4. **Un reset è senza ritorno.** Un dispositivo deregistrato o riportato alle impostazioni di fabbrica dopo il 20 maggio non si può più registrare.

C'è anche un cambiamento più vecchio da tenere presente: dal 26 febbraio 2025 il sito di Amazon non offre più «Scarica e trasferisci via USB», l'opzione che permetteva di scaricare sul computer un libro acquistato per copiarlo sul Kindle con il cavo. I libri comprati che non sono già sul dispositivo, quindi, non ci arrivano più.

## Prima di tutto: non resettarlo

Il primo consiglio è non toccare niente che riguardi l'account. Un reset di fabbrica cancella i libri scaricati e lascia il Kindle senza registrazione, e oggi non c'è modo di registrarlo di nuovo. Se il lettore ha un problema, prova prima a riavviarlo dalle impostazioni o tenendo premuto il tasto di accensione.

Poi fai una copia di sicurezza. Collega il Kindle al computer con il cavo USB: compare come un disco, e la cartella `documents` contiene i libri e i file delle note e delle evidenziazioni. Copiala sul computer. I libri acquistati restano protetti dal DRM e si leggono solo su un Kindle registrato allo stesso account, ma la copia ti mette al riparo da un guasto e conserva le tue evidenziazioni, che stanno in `My Clippings.txt`.

## Caricare libri con il cavo

Il cavo USB funziona come sempre, ed è da qui che passano i libri nuovi. Basta copiare i file nella cartella `documents`, espellere il disco e scollegare.

1. **Scegli libri senza DRM.** Un vecchio Kindle legge i file che non sono legati a un altro negozio o a un altro account. Ne trovi moltissimi gratis e legali tra le opere di pubblico dominio: Liber Liber per i classici italiani, Project Gutenberg, Standard Ebooks e Wikisource. Molti editori e autori vendono anche ebook senza DRM.
2. **Usa il formato giusto.** Il Kindle 4 e il Kindle di quinta generazione leggono i file Kindle (AZW3 e MOBI), PDF e TXT, ma non l'EPUB, il formato più diffuso. Il supporto agli AZW3 è arrivato su questi modelli con l'aggiornamento 4.1.0 del 2012.
3. **Converti gli EPUB con Calibre.** Calibre è un programma gratuito e open source per Mac, Windows e Linux. Aggiungi l'EPUB alla libreria, scegli «Converti libri» con AZW3 come formato di uscita, collega il Kindle e usa «Invia al dispositivo». Calibre mette il file al posto giusto e prepara anche la copertina.
4. **Tieni i PDF per i documenti semplici.** Su uno schermo da 6 pollici un PDF impaginato per l'A4 si legge male. Se il testo è scorrevole, convertirlo in AZW3 dà risultati migliori, anche se le pagine con tabelle e immagini possono uscire imperfette.

> **Suggerimento:** prima di convertire tutto in AZW3, controlla la versione del software del Kindle nelle impostazioni, alla voce con le informazioni sul dispositivo. Con una versione 4.1 o successiva gli AZW3 vanno bene; con una più vecchia usa il MOBI, che anche i firmware precedenti leggono.

Non contare invece sull'invio dei libri via email con «Send to Kindle»: Amazon conferma che su questi modelli non è più disponibile e che i documenti personali si trasferiscono via USB. Il cavo non dipende da nessun servizio ed è la strada sicura.

## Quando ha senso un sistema diverso

Il software di Amazon su questi lettori non riceverà più novità: niente EPUB, nessun miglioramento all'impaginazione, e un menu pensato attorno a un negozio che non c'è più. Chi vuole di più può sostituirlo con un sistema alternativo, ma è un passo da fare sapendo cosa si rischia.

[Lectio](/progetti/lectio/), per esempio, è un piccolo sistema open source per il Kindle 4 senza touch: si avvia sui libri, legge EPUB, MOBI, FB2, TXT e PDF senza conversioni, ha le copertine, la modalità notte, le evidenziazioni e il trasferimento dei libri via Wi-Fi da un browser. Per installarlo servono il jailbreak, un backup completo del Kindle e una compilazione sul computer, come spiega la [guida all'installazione](/progetti/lectio/docs/installazione/). Sostituisce il software di Amazon, che si può rimettere solo con quel backup, e un errore può rendere il Kindle inutilizzabile. Il Kindle di quinta generazione ha la stessa struttura, ma con Lectio non è ancora stato provato.

Se il tuo Kindle si limita a leggere i romanzi che copi con Calibre, il software originale basta e avanza. Un sistema diverso conviene a chi ha voglia di smanettare e vuole un lettore che apra qualsiasi libro senza passare dal computer ogni volta.

## Cosa tenere a mente

La fine del Kindle Store su questi modelli non spegne i dispositivi: toglie loro il negozio, non la capacità di leggere. Non resettarli, salva la cartella `documents` e impara a usare il cavo e Calibre: così un lettore di oltre dieci anni fa continua a fare bene il suo unico lavoro. È anche un buon promemoria per il futuro: i libri che possiedi davvero, in un formato aperto e senza DRM, non dipendono da un negozio che un giorno potrebbe chiudere.
