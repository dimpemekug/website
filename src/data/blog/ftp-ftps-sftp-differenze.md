---
title: "FTP, FTPS o SFTP: le differenze e quale scegliere"
description: Il pannello dell'hosting o il NAS propongono FTP, FTPS e SFTP, e i nomi si somigliano tanto da sembrare la stessa cosa. Non lo sono. Come funzionano, cosa protegge ciascuno e quale usare per un sito, un server o un NAS.
seoDescription: "FTP, FTPS e SFTP spiegati: come funzionano, perché l'FTP in chiaro espone la password e quale protocollo scegliere per un sito, un server o un NAS."
pubDatetime: 2026-12-11T09:00:00Z
related:
  - app-mac-connessioni-internet-firewall
  - passkey-addio-password-2026
  - backup-iphone-webdav-s3
relatedProjects:
  - portus
sources:
  - title: "RFC 959: File Transfer Protocol (FTP)"
    publisher: "IETF"
    url: "https://www.rfc-editor.org/rfc/rfc959.html"
  - title: "RFC 4217: Securing FTP with TLS"
    publisher: "IETF"
    url: "https://www.rfc-editor.org/rfc/rfc4217.html"
  - title: "SSH File Transfer Protocol (draft-ietf-secsh-filexfer-13)"
    publisher: "IETF"
    url: "https://datatracker.ietf.org/doc/html/draft-ietf-secsh-filexfer-13"
  - title: "Stopping FTP support in Firefox 90"
    publisher: "Mozilla"
    url: "https://blog.mozilla.org/security/2021/07/20/stopping-ftp-support-in-firefox-90/"
  - title: "Servers and shared computers you can connect to on Mac"
    publisher: "Apple"
    url: "https://support.apple.com/guide/mac-help/servers-shared-computers-connect-mac-mchlp3015/mac"
tags:
  - networking
  - cybersecurity
  - macos
draft: false
---

Apri il pannello dell'hosting per caricare un sito, o le impostazioni del NAS per raggiungere i file da fuori casa, e trovi tre voci quasi uguali: FTP, FTPS e SFTP. Sembrano varianti dello stesso protocollo, ma due di loro proteggono password e file e una no, e la terza non ha nulla a che vedere con l'FTP se non il nome. Sapere come funzionano aiuta a scegliere quella giusta e a capire i messaggi che il programma mostra la prima volta che ti colleghi.

<figure>
  <img
    src="https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=1200&q=80"
    alt="Il prompt di un terminale Linux con il nome utente in verde e il comando sudo in bianco su fondo nero"
    width="1200"
    height="900"
  />
  <figcaption class="text-center">
    SFTP passa dalla stessa connessione SSH che si usa per i comandi sul server.
  </figcaption>
</figure>

## FTP: il protocollo storico, tutto in chiaro

L'FTP è uno dei protocolli più vecchi di Internet: la versione che si usa ancora oggi è descritta in un documento del 1985. Nasce in un'epoca in cui la rete era fatta di università che si fidavano l'una dell'altra, e si vede: nome utente, password e file viaggiano **in chiaro**. Chiunque stia sulla stessa rete, come un Wi-Fi pubblico, o lungo il percorso può leggerli.

Ha anche un'altra particolarità: usa due connessioni, una per i comandi (di solito sulla porta 21) e una nuova per ogni trasferimento o elenco di file. È la ragione per cui l'FTP dà spesso problemi con router e firewall, e per cui esiste la **modalità passiva**, in cui è il client ad aprire anche la seconda connessione.

I browser lo hanno abbandonato: Chrome e Firefox hanno tolto il supporto all'FTP nel 2021, citando sicurezza e uso ormai scarso.

## FTPS: lo stesso FTP, con la cifratura

L'FTPS è l'FTP di sempre protetto da TLS, la stessa cifratura dei siti in HTTPS. Comandi, password e file viaggiano cifrati, e il server presenta un certificato che ne dimostra l'identità. Ne esistono due varianti, che i programmi chiamano in modi diversi:

1. **TLS esplicito (FTPES).** La connessione parte come FTP normale sulla porta 21, poi il client chiede di passare alla cifratura prima di inviare la password. È il metodo descritto dallo standard del 2005 ed è quello da preferire.
2. **TLS implicito.** La connessione è cifrata fin dall'inizio, su una porta dedicata, di solito la 990. È una variante più vecchia, mai standardizzata e oggi considerata superata, ma alcuni server la usano ancora.

L'FTPS si porta dietro le due connessioni dell'FTP. Anzi, con il canale cifrato i firewall non riescono più a leggere quale porta aprire, quindi la modalità passiva diventa quasi obbligatoria.

## SFTP: un protocollo diverso, dentro SSH

Nonostante il nome, l'SFTP non è FTP. È un protocollo progettato da zero per funzionare dentro **SSH**, la connessione cifrata che amministratori e sviluppatori usano per lavorare sui server da remoto. Usa una sola connessione, di solito sulla porta 22, e la stessa cifratura e gli stessi accessi di SSH.

In pratica questo significa due cose:

1. **Spesso c'è già.** Un server Linux, un VPS o molti NAS con SSH attivo parlano SFTP senza installare altro.
2. **Puoi accedere con una chiave** invece che con una password: una coppia di chiavi crittografiche, di cui la parte privata resta sul tuo dispositivo. È più sicuro di una password e non si può indovinare.

Al primo collegamento il client mostra l'**impronta** della chiave del server e chiede se fidarsi. Non è una formalità: se la confronti con quella indicata dall'hosting o dall'amministratore, sai di parlare con il server giusto. Se un giorno l'impronta cambia senza motivo, conviene fermarsi e chiedere.

> **Suggerimento:** se il programma avvisa che l'identità del server è cambiata, non accettare in automatico. Di solito il motivo è innocuo, come un server reinstallato, ma è anche esattamente quello che vedresti se qualcuno si mettesse in mezzo alla connessione.

## Quale scegliere

1. **SFTP, quando c'è.** Per un VPS, un server aziendale o un NAS con SSH è la scelta più semplice e più sicura: una porta, una connessione, accesso con chiave.
2. **FTPS con TLS esplicito, se il servizio offre solo FTP.** Molti hosting condivisi danno FTP e FTPS ma non SSH: in quel caso scegli la versione con TLS e accetta il certificato solo dopo averlo controllato.
3. **FTP in chiaro, quasi mai.** Può avere senso su una rete di casa, per file che non sono riservati e su un dispositivo che non sa fare altro. Mai da un Wi-Fi pubblico, e mai con una password che usi anche altrove.

Se il pannello dell'hosting mostra le credenziali FTP, prova a collegarti in SFTP con gli stessi dati sulla porta 22: con molti servizi funziona, e spesso è indicato nella documentazione.

## Quale client usare

Il Finder del Mac si collega a un server FTP con **Vai › Connessione al server…**, ma solo in lettura: Apple stessa rimanda a un'app apposita per caricare file. Per lavorare davvero serve un client che supporti SFTP e FTPS in entrambe le varianti, che mostri le impronte da confermare invece di accettarle in silenzio e che tenga le password nel Portachiavi. [Portus](/progetti/portus/), gratuita e in arrivo sull'App Store per iPhone, iPad e Mac, fa questo insieme a [WebDAV e Amazon S3](/posts/backup-iphone-webdav-s3/), e la sua guida spiega [cosa fare con le impronte](/progetti/portus/docs/blocco-e-server-fidati/).

## In sintesi

FTP, FTPS e SFTP fanno tutti la stessa cosa, spostare file tra il tuo dispositivo e un server, ma solo due di loro lo fanno senza mostrare la password a chi ascolta. L'FTP resta in giro perché è semplice e lo capiscono anche gli apparecchi più vecchi, ma ha senso considerarlo un ripiego. Quando puoi scegliere, l'SFTP con una chiave è la strada da prendere; l'FTPS è una buona alternativa quando SSH non c'è.
