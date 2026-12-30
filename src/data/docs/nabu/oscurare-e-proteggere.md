---
title: "Oscurare e proteggere"
description: "Come Nabu oscura per sempre testo e aree di un PDF, cerca email, telefoni, IBAN e codici fiscali, toglie le informazioni nascoste e mette le password."
project: "nabu"
order: 9
section: "Privacy e sicurezza"
---

## Oscurare

Un riquadro nero disegnato sopra un testo lo nasconde alla vista, ma il testo resta nel file e si può copiare. **Oscura** invece lo toglie davvero.

### Segnare cosa oscurare

- **Strumento Oscura** (sezione **Oscura** della barra Marcatura sul Mac, pulsante **Oscura** su iPhone e iPad): trascina sulle aree da togliere; su iPhone e iPad un tocco su una parola la segna.
- **Trova e oscura…** (sul Mac nel menu **Strumenti**; su iPhone e iPad tieni premuta la lente nella barra in alto, o toccala con lo strumento Oscura acceso): cerca parole e frasi così come sono scritte, con **Maiuscole e minuscole** e **Solo parole intere**. In **Trova anche** puoi far cercare a Nabu **Indirizzi email**, **Numeri di telefono**, **IBAN** (con il controllo delle cifre) e **Codici fiscali**. **Segna da oscurare** segna i risultati. Le pagine senza testo (scansioni non riconosciute) non si possono cercare e vengono elencate.
  - **Dove cerca**: nel testo delle pagine, nei campi compilati, nelle caselle di testo e nei commenti con le loro risposte. Trova anche ciò che è diviso tra due righe o tra due pagine.
  - **Cosa non può coprire**: se la parola o il dato è anche nei segnalibri, nelle proprietà del documento o in commenti e campi nascosti, il foglio avvisa «Si trova anche dove l'oscuramento non arriva» e dice dove: lì va cambiato o tolto a mano.
- **Oscura pagine** segna pagine intere, compresa la parte nascosta dal ritaglio; su iPhone e iPad scegli le pagine in **Pagine intere**.

Le aree segnate non cambiano ancora il documento: puoi controllarle, spostarle o toglierle.

### Stile

Per le aree segnate scegli il **Colore di riempimento** (nero, grigio, bianco, rosso o blu) e, se vuoi, un **Testo sovrapposto** come «OMISSIS», con il suo colore e l'allineamento.

### Applicare

**Applica oscuramenti…** (su iPhone e iPad il pulsante rosso **Applica**) chiede conferma e poi:

- toglie i caratteri toccati dall'area, anche solo in parte;
- toglie i disegni che stanno dentro l'area, e dai disegni più grandi solo la parte coperta;
- rende neri nel file i pixel delle immagini sotto l'area;
- toglie le annotazioni che toccano l'area, con le loro risposte.

Il resto della pagina resta testo vero, che si cerca e si copia. Se in un caso particolare Nabu non riesce a togliere solo la parte coperta, quella pagina diventa un'immagine a 200 dpi e il suo testo non si può più selezionare.

Anche prima di applicare, Esporta, Estrai pagine, la stampa e le altre uscite producono una copia già oscurata. **Invia con AirDrop…** e, sul Mac, **Condividi** mandano una copia oscurata senza cambiare il documento aperto.

## Togli informazioni nascoste

Un PDF porta con sé più di quello che si vede. **Togli informazioni nascoste…** (sul Mac nel menu **Archivio**, su iPhone e iPad in **Protezione** nel menu del titolo) elenca ciò che ha trovato e lo toglie:

- **Proprietà del documento**: titolo, autore, oggetto, parole chiave, programma, date e metadati XMP;
- **Commenti e segni**;
- **Annotazioni nascoste**, non mostrate o fuori dalla pagina;
- **Livelli nascosti**;
- **Testo nascosto**: fuori dalla pagina, coperto o invisibile;
- **Script e azioni**, compresi i calcoli e i formati dei moduli;
- **Allegati**;
- **Dati privati dei programmi**;
- **Miniature delle pagine**.

All'apertura sono scelte tutte le voci trovate tranne i commenti. In più, sotto **Tolti comunque**, Nabu toglie sempre le versioni precedenti del file e i dati rimasti da vecchie modifiche, perché al salvataggio riscrive il file da capo. Le firme digitali del documento non saranno più valide, e il foglio lo ricorda.

La stessa pulizia c'è come opzione in [Esporta](/progetti/nabu/docs/salvare-esportare-e-stampare), dove i commenti restano.

## Password e permessi

In **Password e permessi…** (menu **Archivio** sul Mac, **Protezione** nel menu del titolo su iPhone e iPad):

- **Richiedi una password per aprire il documento**, da scrivere due volte;
- **Richiedi una password proprietario per cambiare i permessi**, con **Consenti la stampa**, **Consenti la copia di testo e immagini** e **Consenti modifiche e riorganizzazione delle pagine**. Commenti, compilazione dei moduli e accessibilità restano sempre permessi.

Nabu cifra con AES-256 e apre anche i file cifrati con RC4 e AES-128. Password e permessi si applicano quando salvi o esporti. Per la cifratura con i certificati vedi [Firma a mano e firma digitale](/progetti/nabu/docs/firma-a-mano-e-firma-digitale).

## Proprietà

**Proprietà…** mostra e fa cambiare **Titolo**, **Autore**, **Oggetto**, **Parole chiave** (separate da virgole) e **Applicazione**; il programma che ha creato il PDF e se è ottimizzato per il web si vedono soltanto. Su iPhone e iPad compaiono anche le date di creazione e di modifica.
