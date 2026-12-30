---
title: "Backup dall'iPhone su WebDAV o S3: NAS di casa e cloud"
description: Foto, scansioni e documenti dell'iPhone possono finire anche su un NAS di casa o su uno spazio S3, oltre che su iCloud. Cosa sono WebDAV e S3, cosa preparare sul server e come caricare i file a mano o in automatico con Comandi Rapidi.
seoDescription: "Come fare una copia dei file dell'iPhone su un NAS con WebDAV o su uno spazio S3: cosa preparare, come caricare i file e come automatizzare tutto."
pubDatetime: 2026-12-13T08:00:00Z
modDatetime: 2026-12-30T08:00:00Z
related:
  - ftp-ftps-sftp-differenze
  - local-first-app-offline-sincronizzazione-2026
  - fumetti-manga-server-komga-kavita-iphone
relatedProjects:
  - portus
sources:
  - title: "Back Up Business Data"
    publisher: "CISA"
    url: "https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/back-up-business-data"
  - title: "Delete and recover photos and videos on iCloud.com"
    publisher: "Apple"
    url: "https://support.apple.com/guide/icloud/delete-and-recover-photos-and-videos-mm08b49040b5/icloud"
  - title: "HTTP Extensions for Web Distributed Authoring and Versioning (WebDAV)"
    publisher: "IETF"
    url: "https://www.rfc-editor.org/rfc/rfc4918.html"
  - title: "Uploading objects"
    publisher: "Amazon Web Services"
    url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/upload-objects.html"
  - title: "Pricing"
    publisher: "Cloudflare"
    url: "https://developers.cloudflare.com/r2/pricing/"
tags:
  - mobile
  - cloud-computing
  - networking
draft: false
---

Sull'iPhone le foto, i PDF scansionati e i documenti di lavoro di solito stanno in un posto solo: il telefono, e al massimo iCloud. Se hai un NAS in casa, o uno spazio di archiviazione compatibile S3, puoi tenerne una seconda copia che dipende solo da te. Per arrivarci servono due protocolli che l'iPhone non usa di suo per i backup, WebDAV e S3, e un'app che li parli. Vediamo cosa sono, cosa preparare sul server e come caricare i file, a mano o in automatico.

<figure>
  <img
    src="https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=1200&q=80"
    alt="Un disco rigido aperto, con il piatto e la testina di lettura illuminati da una luce arancione"
    width="1200"
    height="800"
  />
  <figcaption class="text-center">
    Ogni disco prima o poi si guasta: per questo una copia dei file conviene tenerla da un'altra parte.
  </figcaption>
</figure>

## Perché non basta iCloud

iCloud è una **sincronizzazione**, non un backup nel senso stretto: se elimini una foto con Foto di iCloud attivo, Apple spiega che sparisce da tutti i dispositivi. Lo stesso vale per un file cancellato per sbaglio in iCloud Drive, una volta che il cestino si è svuotato. È comodo per avere tutto ovunque, ma non protegge dagli errori.

Chi si occupa di backup ripete da anni la **regola 3-2-1**: tre copie dei dati, su due supporti diversi, di cui una in un altro luogo. Per i file dell'iPhone vuol dire, in pratica, il telefono, iCloud e una terza copia su qualcosa che controlli tu: un NAS in casa o uno spazio di archiviazione in cloud scelto da te.

## WebDAV e S3, in breve

1. **WebDAV.** È un'estensione dell'HTTP, il protocollo del web, che permette di leggere e scrivere file su un server come se fosse una cartella. Lo parlano molti NAS e servizi: su un Synology si attiva installando il pacchetto **WebDAV Server**, che usa la porta 5005 in HTTP e la 5006 in HTTPS; su Nextcloud l'indirizzo ha la forma `https://server/remote.php/dav/files/<utente>/`.
2. **S3.** È il protocollo di Amazon S3 per l'archiviazione "a oggetti", diventato uno standard di fatto: lo usano anche Cloudflare R2, Backblaze B2 e molti altri, e MinIO permette di averlo su un server proprio. I file stanno dentro un **bucket**, e invece di nome utente e password si usano una chiave d'accesso e una chiave segreta. Alcuni servizi hanno una quota gratuita: Cloudflare R2, per esempio, include 10 GB al mese.

Quale scegliere dipende da cosa hai già. Con un NAS in casa, WebDAV è la strada più breve. Senza un NAS, o se vuoi una copia lontana da casa, uno spazio S3 costa poco e non va mantenuto.

## Cosa preparare sul server

1. **Solo connessioni cifrate.** Con WebDAV usa l'HTTPS, mai l'HTTP: in HTTP la password viaggia in chiaro, come con l'FTP (ne abbiamo parlato in [FTP, FTPS o SFTP](/posts/ftp-ftps-sftp-differenze/)). S3 lavora già in HTTPS.
2. **Un accesso solo per il backup.** Sul NAS crea un utente che veda una sola cartella condivisa; su S3 crea una chiave limitata al bucket del backup, invece di usare quella principale dell'account. Se il telefono si perde, revochi quell'accesso e basta.
3. **Una struttura di cartelle.** Per esempio `Backup/iPhone/Foto` e `Backup/iPhone/Documenti`: ritrovare un file tra un anno sarà più facile.
4. **Raggiungibilità da fuori casa**, se ti serve. Un NAS raggiungibile da Internet richiede un indirizzo fisso o un DNS dinamico, l'apertura di una porta sul router e un certificato valido: è il punto dove si sbaglia più spesso. Se il backup lo fai solo quando sei sul Wi-Fi di casa, puoi saltarlo.

## Caricare i file a mano

Serve un client che parli WebDAV e S3. [Portus](/progetti/portus/), l'app che sviluppo per iPhone, iPad e Mac (gratuita, in arrivo sull'App Store), li supporta insieme a FTP e SFTP. Dopo aver aggiunto il server, i modi per copiare i file sono due:

1. **Carica file… o Carica cartella…** dal menu **+** della cartella del server: scegli i file dall'app File e partono nella coda dei trasferimenti.
2. **Sincronizza cartelle…** con il verso **Questo dispositivo → Server**: Portus confronta le due cartelle, mostra un'anteprima di cosa copierà e trasferisce solo i file nuovi o cambiati. La sincronizzazione resta salvata e la rifai con un tocco.

I trasferimenti continuano anche se passi a un'altra app, con l'avanzamento mostrato dal sistema. I passaggi sono nella guida a [sincronizzare le cartelle](/progetti/portus/docs/sincronizzare-le-cartelle/).

## Automatizzare con Comandi Rapidi

Un backup che dipende dalla memoria di chi lo fa, prima o poi, salta. Con l'app Comandi Rapidi puoi farlo partire da solo:

1. **Crea un'automazione personale** con un evento come **Ora del giorno**, per esempio ogni sera alle 23.
2. **Aggiungi le azioni**: **Trova foto**, con un filtro sulle foto degli ultimi giorni, e poi **Carica file** di Portus, con il server e una cartella come `Backup/iPhone/Foto`. Se la cartella manca, viene creata.
3. **Togli la conferma**: con iOS 26 e precedenti disattiva **Chiedi prima di eseguire** nell'automazione. Con iOS 27 l'automazione si aggiunge dentro il comando (**Modifica**, poi **Automazione**), e l'esecuzione senza conferma si attiva dai dettagli del comando, alla voce **Privacy**. Per alcuni eventi, come l'ora del giorno, iOS lo consente; per altri chiede sempre.

Con **Sostituisci i file con lo stesso nome** spenta, un file che esiste già sul server viene caricato con un nome nuovo invece di sovrascrivere quello vecchio. Per i video lunghi conviene la coda dell'app: l'azione di Comandi Rapidi carica i file in un colpo solo, mentre la coda mostra l'avanzamento e si può mettere in pausa.

> **Suggerimento:** un backup vale quanto il primo ripristino riuscito. Dopo averlo impostato, scarica dal server un paio di file a caso e aprili: è l'unico modo per sapere che la copia c'è davvero ed è leggibile.

## I limiti da conoscere

1. **Un caricamento interrotto riparte da capo.** Con WebDAV e S3 non si riprende da dove si era fermato, come succede invece con FTP e SFTP: per file grandi conviene il Wi-Fi.
2. **I file molto grandi su S3.** Un singolo caricamento S3 ha un tetto di 5 GB; oltre serve il caricamento a più parti, che Portus non fa ancora.
3. **La copia non è cifrata da te.** Il collegamento è protetto, ma sul server i file stanno così come li hai inviati. Su un NAS di casa è normale; su un servizio cloud, per i documenti delicati, valuta di cifrarli prima o di scegliere un fornitore che lo faccia lato server.

## In sintesi

WebDAV e S3 sono due modi diversi per arrivare allo stesso risultato: una copia dei file dell'iPhone che non dipende da iCloud e che sta dove decidi tu, sul NAS di casa o in uno spazio cloud. La parte più delicata è la preparazione del server, con connessioni cifrate e un accesso dedicato; il resto è una cartella da sincronizzare e, se vuoi, un'automazione che ci pensa ogni sera. Una volta impostato, l'unica abitudine da tenere è controllare ogni tanto che i file si possano davvero riaprire.
