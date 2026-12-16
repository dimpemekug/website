---
title: "Protezione e campi modulo"
description: "Documenti di Word protetti in Documenta: DOCX con password, protezione di Word e sezioni protette, Rimuovi protezione e campi modulo da compilare."
project: "documenta"
order: 12
section: "Revisione"
---

## DOCX protetti da password

Un documento Word cifrato con una password, da Word, LibreOffice o un'altra app di Office, si apre in Documenta: un avviso dice che il documento **è protetto da una password** e chiede di scriverla. Con la password sbagliata l'avviso dice **La password non è giusta. Riprova.**; annullando, il documento non si apre.

Documenta ricorda la password finché il documento è aperto e lo salva di nuovo cifrato, con la stessa password (AES-256, come Word). Una copia in un altro formato, con **Esporta** o **Salva come**, invece non è cifrata. Vale sul Mac, su iPhone e su iPad.

## Protezione di Word

Un documento protetto in Word resta protetto anche in Documenta. Sul Mac una fascia sopra le pagine dice quale protezione c'è; su iPhone e iPad lo dice un lucchetto nella barra in alto.

| Protezione | Cosa si può fare |
|---|---|
| Protetto: sola lettura | leggere, non cambiare il documento |
| Protetto: solo commenti | aggiungere, modificare e risolvere commenti |
| Protetto: solo moduli | compilare i campi modulo |
| Protetto: modifiche registrate | scrivere, con la registrazione delle modifiche sempre accesa; le revisioni non si accettano né si rifiutano |

Le **sezioni protette** di Word e di LibreOffice, anche dentro le celle delle tabelle e nelle caselle di testo, non si possono cambiare; i commenti sì. Di una casella o di una forma con il testo protetto si possono cambiare posizione, misure e aspetto.

**Rimuovi protezione…**, nella fascia o nel lucchetto e nel menu **Modifica › Revisioni**, toglie la protezione e le sezioni protette, anche dal file salvato. Se il documento è stato protetto con una password, Documenta la chiede. Una password calcolata con un metodo che Documenta non conosce si può togliere dopo una conferma: la protezione di Word non cifra il documento.

Finché non la togli, la protezione di Word torna nel DOCX salvato e le sezioni protette in DOCX e ODT. Annullare si può sempre.

## Campi modulo

I campi modulo dei file Word, LibreOffice, RTF e DOC si compilano e restano campi nel file salvato. Hanno lo sfondo grigio.

- **Casella di testo modulo**, **Elenco a discesa** e **Data modulo**: sul Mac si compilano con un doppio clic sul campo; su iPhone e iPad con **Compila campo** nel menu che compare sul testo.
- **Casella di controllo**: un clic (un tocco su iPhone e iPad) la spunta o la toglie.

Per aggiungere un campo: **Inserisci › Campo modulo** sul Mac, **+ › Campi e data › Campo modulo** su iPhone e iPad. Ogni cambio si annulla in un passo. Nei documenti protetti con **solo moduli** si possono compilare solo questi campi.
