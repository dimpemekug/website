---
title: "Fumetti e manga dal tuo server su iPhone e iPad: Komga, Kavita o Jellyfin"
seoTitle: "Komga, Kavita o Jellyfin: fumetti dal tuo server su iPhone"
description: Una collezione di fumetti e manga in CBZ sul NAS o su un vecchio computer si può leggere ovunque, senza copiare i file su ogni dispositivo. Cosa fanno Komga, Kavita e Jellyfin, quale scegliere e come leggere su iPhone e iPad.
seoDescription: "Leggere fumetti e manga dal NAS su iPhone e iPad: cosa fanno Komga, Kavita e Jellyfin, come funziona l'OPDS e come raggiungere il server da fuori casa."
pubDatetime: 2026-12-18T09:00:00Z
related:
  - backup-iphone-webdav-s3
  - local-first-app-offline-sincronizzazione-2026
  - vecchio-kindle-senza-kindle-store-2026
relatedProjects:
  - legendum
sources:
  - title: "Read with any OPDS reader"
    publisher: "Komga"
    url: "https://komga.org/docs/guides/opds/"
  - title: "Read with Kobo"
    publisher: "Komga"
    url: "https://komga.org/docs/guides/kobo/"
  - title: "OPDS"
    publisher: "Kavita"
    url: "https://wiki.kavitareader.com/guides/features/opds/"
  - title: "Kavita+"
    publisher: "Kavita"
    url: "https://wiki.kavitareader.com/kavita+/"
  - title: "Books"
    publisher: "Jellyfin"
    url: "https://jellyfin.org/docs/general/server/media/books/"
tags:
  - mobile
  - open-source
  - privacy
draft: false
---

Chi ha una collezione di fumetti e manga in digitale finisce presto con centinaia di file CBZ e CBR sparsi tra il computer, un disco esterno e il NAS. Copiarli a mano su iPhone e iPad occupa spazio e fa perdere il segno a ogni cambio di dispositivo. Un **server di lettura** risolve il problema: tiene i file in un posto solo, li ordina in serie con le copertine e li manda all'app di lettura quando servono, ricordando dove sei arrivato. I tre più usati sono Komga, Kavita e Jellyfin, e sono gratuiti e open source.

<figure>
  <img
    src="https://images.unsplash.com/photo-1601639426179-45168809390a?w=1200&q=80"
    alt="Scaffali di una libreria giapponese pieni di volumi di manga, ordinati per serie con i dorsi colorati"
    width="1200"
    height="900"
  />
  <figcaption class="text-center">
    Un server di lettura fa con i file quello che uno scaffale fa con i volumi: li tiene in ordine, serie per serie.
  </figcaption>
</figure>

## Cosa fa un server di lettura

Un server di lettura è un programma che gira sempre su un dispositivo di casa: un NAS, un mini PC, un Mac che resta acceso. Gli indichi le cartelle dei fumetti e lui fa il resto:

1. **Ordina la collezione.** Riconosce serie e volumi dai nomi delle cartelle e dei file, estrae le copertine e legge i metadati, come quelli del file `ComicInfo.xml` che molti archivi CBZ contengono.
2. **Ricorda i progressi.** Il punto di lettura sta sul server, quindi riprendi dal telefono la pagina lasciata sul tablet.
3. **Distribuisce i file.** Ha un lettore nel browser e parla con le app attraverso le sue API o attraverso l'**OPDS**, il formato standard dei cataloghi di libri digitali.

Si installano quasi sempre con Docker, che i NAS di Synology, QNAP e Unraid supportano dalle loro interfacce.

## Komga: pensato per i fumetti

Komga nasce per fumetti e manga e si vede: legge gli archivi CBZ e CBR, i PDF e gli EPUB, e organizza tutto in librerie, serie, raccolte e liste di lettura. Ha un lettore web anche per i webtoon a scorrimento verticale.

Per le app offre due cataloghi OPDS, uno per la versione 1.2 e uno per la 2.0, agli indirizzi `/opds/v1.2/catalog` e `/opds/v2/catalog` del server. Supporta anche l'estensione **OPDS Page Streaming**, che permette all'app di chiedere una pagina alla volta invece di scaricare tutto l'archivio prima di aprirlo.

Ha anche due funzioni rare: la sincronizzazione con i lettori **Kobo**, che si collegano a Komga al posto dei server di Kobo (solo per gli EPUB), e quella con **KOReader**, il lettore open source che gira anche sui vecchi Kindle sbloccati.

## Kavita: fumetti e libri insieme

Kavita mette sullo stesso piano fumetti, manga e libri. Per i fumetti legge archivi CBZ, CBR, CB7, CBT, ZIP, RAR e 7Z e le cartelle di immagini; per i libri EPUB e PDF. Il lettore di ebook nel browser è curato quanto quello dei fumetti, ed è il motivo per cui lo sceglie chi ha anche una biblioteca di romanzi.

L'OPDS è attivo fin dall'installazione, con l'estensione per le pagine in streaming. Ogni utente ha un proprio indirizzo del catalogo, che contiene la sua chiave di accesso: raccolte, liste di lettura e l'elenco dei libri da leggere compaiono come sezioni del catalogo. Alcune funzioni in più, come i metadati scaricati da servizi esterni, fanno parte di **Kavita+**, un servizio a pagamento facoltativo: il server resta gratuito.

## Jellyfin: se lo usi già per i video

Jellyfin è soprattutto un server per film, serie e musica, l'alternativa open source a Plex. Sa catalogare anche libri e fumetti: nelle librerie di libri accetta CBZ, CBR, CB7, EPUB, PDF e MOBI, tra gli altri.

Per i fumetti è meno ricco di Komga e Kavita, ma ha un vantaggio pratico: se Jellyfin gira già sul NAS per i video, aggiungere i fumetti è questione di una libreria in più, senza un altro servizio da installare e aggiornare.

> **Suggerimento:** prima di scegliere, guarda come sono ordinati i tuoi file. Una cartella per serie, con i volumi numerati in modo coerente (`Serie/Serie v01.cbz`, `Serie v02.cbz`…), funziona bene con tutti e tre; nomi a caso costringono a sistemare la libreria a mano.

## Quale scegliere

1. **Komga**, se leggi soprattutto fumetti e manga e vuoi la gestione più precisa di serie, raccolte e metadati, o se hai un lettore Kobo.
2. **Kavita**, se accanto ai fumetti hai molti ebook e vuoi un solo posto per tutto, con un buon lettore anche per i libri.
3. **Jellyfin**, se lo usi già per film e serie e i fumetti sono una parte piccola della collezione.

Nulla vieta di provarli: leggono le stesse cartelle senza modificare i file, quindi puoi installarne due e tenere quello che ti convince.

## Leggere su iPhone e iPad

Il lettore nel browser di Safari funziona, ma un'app dedicata è più comoda: pagine a tutto schermo, doppia pagina sull'iPad, lettura da destra a sinistra per i manga e download per leggere senza rete. Quasi tutte le app di lettura per iOS parlano OPDS, quindi si collegano a Komga e a Kavita con l'indirizzo del catalogo, nome utente e password o la chiave.

Prima di affezionarti a un'app, controlla due cose:

1. **Che il punto di lettura torni al server.** Molte app OPDS leggono e basta: il progresso resta sul telefono e il server non lo sa.
2. **Che le pagine arrivino in streaming.** Con l'estensione OPDS Page Streaming un volume si apre subito; senza, l'app scarica l'intero archivio prima della prima pagina.

Una delle app che fa entrambe le cose è [Legendum](/progetti/legendum/), per iPhone e iPad, oggi in beta su TestFlight: si collega a Komga, Kavita, Jellyfin e a qualunque catalogo OPDS, sincronizza il punto di lettura con il server e tiene in un'unica libreria anche i file importati dall'app File.

## Da fuori casa

In casa basta l'indirizzo del server sulla rete locale. Fuori casa la tentazione è aprire la porta del server sul router, ma è la scelta peggiore: il server resta esposto a chiunque su Internet, e l'OPDS di Kavita e la sincronizzazione Kobo di Komga mettono la chiave di accesso nell'indirizzo, che senza HTTPS viaggia in chiaro.

Le strade più sicure sono due:

1. **Una VPN verso casa**, come WireGuard o Tailscale: il telefono entra nella rete di casa e usa l'indirizzo locale, senza nulla di aperto su Internet.
2. **Un reverse proxy con HTTPS**, se vuoi un indirizzo pubblico: il server resta dietro un programma che gestisce il certificato e la cifratura. È la strada che la documentazione di Komga indica per la sincronizzazione Kobo.

## In sintesi

Un server di lettura trasforma una cartella di file in una biblioteca vera: ordinata, con le copertine, raggiungibile da ogni dispositivo e con il segno che ti segue. Komga è il più preciso per i fumetti, Kavita il più completo se leggi anche libri, Jellyfin il più comodo se c'è già. I file restano tuoi, sul tuo disco, e nessun negozio può toglierli dalla libreria. Resta solo da ricordare che ogni disco prima o poi si guasta: della collezione conviene tenere anche una [seconda copia](/posts/backup-iphone-webdav-s3/), su un altro disco o nel cloud.
