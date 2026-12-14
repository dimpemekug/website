---
title: "Trasferimento Wi-Fi"
description: "Inviare, scaricare ed eliminare i libri del Kindle da un browser: scelta della rete, password con la tastiera a schermo, PIN, sicurezza e limiti."
project: "lectio"
order: 6
section: "Funzionalità"
---

Dalla Home, **Trasferimento Wi-Fi** collega il Kindle alla tua rete e apre una piccola pagina web: da un telefono o da un computer della stessa rete mandi libri al Kindle, li scarichi o li elimini, senza cavo. È arrivato con Lectio 1.1.

Il Wi-Fi è acceso **solo mentre questa schermata è aperta**: quando esci Lectio lo spegne e scarica il driver. Lectio non si collega a nessun servizio su Internet; la pagina la apri tu, sulla tua rete.

## Scegliere la rete

La prima volta, o se `.lectio/wifi.txt` non indica una rete, Lectio cerca le reti vicine («Cerco le reti», qualche secondo) e mostra **Scegli una rete**:

- le reti in ordine di segnale, con quattro tacche e sotto il nome il tipo di accesso: **Password**, **Rete aperta**, **WEP: non supportata** o **Accesso aziendale: non supportato**; la rete già salvata porta anche **Salvata**;
- **Altra rete...** per una rete nascosta: scrivi prima il nome, poi la password (vuota se la rete è aperta);
- **Cerca di nuovo**.

Su e giù scelgono, il centro sceglie la rete, **Menu** cerca di nuovo, **Indietro** o **Home** tornano alla Home. Il Kindle 4 vede solo le reti a **2,4 GHz**: quelle a 5 GHz non compaiono. Se la ricerca non riesce compare «Impossibile cercare le reti»: il centro riprova.

Le volte dopo Lectio si collega subito alla rete salvata. Per cambiarla premi **Menu** («Reti») mentre si collega o nella schermata del trasferimento.

### La password

La password si scrive con una tastiera a schermo: quattro file di tasti e, sotto, **ABC** (maiuscole), **#+=** (simboli), **spazio**, **Cancella** e **OK**.

- Le frecce muovono il cursore, il centro scrive il tasto scelto.
- **Pagina indietro** cancella l'ultimo carattere; **pagina avanti** passa da minuscole a maiuscole a simboli.
- **Menu** nasconde o mostra quello che scrivi.
- **Indietro** annulla e torna all'elenco delle reti.
- **OK** sulla tastiera conferma. La password deve avere da 8 a 63 caratteri, come scritta sul modem, fatta di lettere, cifre e simboli.

La rete e la password vengono salvate in `.lectio/wifi.txt`.

### Il file wifi.txt

`.lectio/wifi.txt` si può scrivere anche dal computer, con il Kindle collegato via USB: due righe, `ssid=` seguito dal nome della rete e `password=` seguito dalla password, senza spazi intorno all'uguale. Senza password la rete è considerata aperta. Se il file manca, Lectio ne crea uno vuoto con queste istruzioni.

La password resta **in chiaro** in quel file. Nei log del Wi-Fi (`.lectio/wifi-log.txt`) non viene mai scritta.

## Collegarsi

Lectio mostra «Mi collego a …»: ci vuole al massimo un minuto. **Indietro** annulla, **Menu** sceglie un'altra rete.

Se non riesce, la schermata «Impossibile collegarsi a …» dice dove si è fermato: la rete non è stata trovata o la password è sbagliata, la rete non ha dato un indirizzo al Kindle, il Wi-Fi del Kindle non si è acceso, oppure `.lectio/wifi.txt` contiene un errore. I dettagli sono in `.lectio/wifi-log.txt`. Il centro o **Menu** riportano all'elenco delle reti, **Indietro** alla Home.

## La pagina web

Collegato, il Kindle mostra «Collegato a …», un indirizzo come `http://192.168.1.23` e un **PIN di 5 cifre**. Su un telefono o un computer della stessa rete:

1. apri l'indirizzo nel browser;
2. scrivi il PIN nella pagina («Scrivi il PIN che vedi sul Kindle») e premi **Apri**.

Da lì la pagina permette di:

- **mandare libri**: **Scegli i file** o trascinali nel riquadro dal computer, anche più di uno insieme, poi **Manda al Kindle**; durante l'invio compare la percentuale. I libri finiscono nella cartella `books`. Passano solo EPUB, PDF, MOBI, FB2 e TXT: gli altri file vengono saltati. Un libro con lo stesso nome di uno già presente riceve un numero, come `nome (2).epub`. Lectio lascia sempre un po' di spazio libero sul disco: se non basta, la pagina dice «Non c'è abbastanza spazio sul Kindle»;
- **vedere i libri** della cartella `books`, con la loro dimensione (quelli nelle sottocartelle non compaiono) e lo spazio libero;
- **scaricare** un libro, con un clic o un tocco sul suo nome;
- **eliminare** un libro con **Elimina**, dopo la conferma. Lectio cancella anche la copertina, la posizione di lettura e i segnalibri di quel libro.

Intanto il Kindle mostra l'ultima cosa successa («Ricevo: …», «Ricevuto: …», «Eliminato: …»), quanti libri sono arrivati e quanti sono stati eliminati, e lo spazio libero. La pagina usa la stessa lingua del Kindle.

Aprendo la pagina, il browser manda anche la sua ora e il suo fuso orario: Lectio ci regola l'orologio del Kindle (vedi [Orologio](/progetti/lectio/docs/impostazioni-usb-e-giochi/#orologio)).

Quando esci, se sono arrivati o spariti dei libri, Lectio aggiorna la libreria e prepara le copertine nuove.

## PIN e sicurezza

- Il PIN è **nuovo ogni volta** che parte il trasferimento. Il browser che lo ha scritto resta dentro finché il PIN non cambia.
- Il **centro** (OK) sul Kindle crea un PIN nuovo: ogni browser, anche quelli già entrati, deve riscriverlo. Serve se qualcuno ha visto il PIN.
- Dopo **cinque PIN sbagliati** la pagina si chiude («Troppi PIN sbagliati») finché non premi OK sul Kindle per un PIN nuovo.
- La pagina è in **HTTP semplice**, non cifrato. Il PIN tiene fuori gli altri della rete, ma non chi può leggere il traffico: su una rete aperta o condivisa potrebbe vedere il PIN e i libri che passano. **Usala solo sulla tua rete** ed esci quando hai finito.
- La password della rete è in chiaro in `.lectio/wifi.txt`: chi ha in mano il disco del Kindle la può leggere.

## Quando si spegne il Wi-Fi

Il Wi-Fi si spegne, e il driver viene scaricato, quando:

- premi **Indietro** («Ferma») o **Home**: torni alla Home;
- premi l'**accensione**: il Kindle si spegne;
- colleghi il **cavo USB**: si apre la schermata USB;
- passano **10 minuti** senza richieste dal browser e senza tasti premuti.

Anche **Menu** («Reti») spegne il Wi-Fi prima di cercare di nuovo le reti.

## Limiti

- Funzionano le reti aperte e quelle con password **WPA o WPA2**. Non funzionano le reti **WEP**, quelle **aziendali** (802.1x) e quelle solo WPA3.
- Il Kindle 4 vede solo le reti a 2,4 GHz.
- Il trasferimento Wi-Fi è stato provato sul Kindle 4, l'unico su cui Lectio è stato installato.
- Oltre a scambiare libri, la rete salvata qui serve solo all'[ora dalla rete](/progetti/lectio/docs/impostazioni-usb-e-giochi/#orologio) all'avvio, che si spegne in Impostazioni › Sistema. Gli aggiornamenti di Lectio si installano dal disco USB, come in [Installazione e ritorno al software Amazon](/progetti/lectio/docs/installazione/).

I tasti di queste schermate sono riassunti in [Tasti](/progetti/lectio/docs/tasti/).
