---
title: "Comandi Rapidi, Siri e widget"
description: "Le azioni di Nabu per Comandi Rapidi e Siri su Mac, iPhone e iPad, dal dividere all'oscurare un PDF, il widget dei documenti recenti e i controlli."
project: "nabu"
order: 17
section: "Dispositivi"
---

## Comandi Rapidi

Nabu offre le sue azioni all'app Comandi Rapidi, uguali su Mac, iPhone e iPad. Si usano in un comando rapido, con Siri o, sul Mac, come azioni rapide del Finder create con Comandi Rapidi.

### Unire e trasformare

| Azione | Parametri | Cosa fa |
| :--- | :--- | :--- |
| **Unisci PDF** | **File**: PDF e immagini; **Formato pagina**, **Margini**, **Immagini per pagina**, **Qualità delle immagini**, **Pulisci come scansioni**, **Riconosci testo**, **Segnalibro per ogni immagine** (sì all'inizio) | Un PDF solo, nell'ordine dato, con i segnalibri dei file e le scelte di [Immagini in PDF](/progetti/nabu/docs/immagini-in-pdf); si ferma se un file è protetto o illeggibile |
| **Dividi PDF** | PDF, **Dividi** (**Ogni tot pagine**, **Ai segnalibri**, **Per dimensione del file**), **Pagine per file** (all'inizio 10), **Dimensione massima (MB)** (all'inizio 10) | Più PDF, come [Dividi documento](/progetti/nabu/docs/pagine-e-contenuti) |
| **Estrai pagine dal PDF** | PDF, **Pagine** (per esempio `1-3, 5`) | Un PDF nuovo con quelle pagine |
| **Ruota pagine del PDF** | PDF, **Rotazione** (a destra all'inizio, a sinistra o capovolta), **Pagine** (vuoto: tutte) | Le pagine ruotate |
| **Riduci le dimensioni del PDF** | PDF | Come **Riduci dimensioni file** in Esporta |
| **Riconosci il testo nel PDF** | PDF | Aggiunge il testo riconosciuto alle pagine che non ne hanno |
| **Aggiungi una filigrana al PDF** | PDF, **Testo**, **Diagonale** (sì all'inizio) | Scrive il testo su tutte le pagine |
| **Esporta le pagine del PDF come immagini** | PDF, **Formato** (PNG, JPEG, HEIC, TIFF), **Risoluzione (dpi)** da 36 a 600, all'inizio 150 | Un'immagine per pagina |

### Proteggere

| Azione | Parametri | Cosa fa |
| :--- | :--- | :--- |
| **Oscura PDF** | PDF, **Parole**, **Dati** (indirizzi email, numeri di telefono, IBAN, codici fiscali), **Maiuscole e minuscole**, **Parole intere** | Toglie per sempre le parole e i dati scelti, come [Trova e oscura](/progetti/nabu/docs/oscurare-e-proteggere); si ferma se non trova nulla, se una pagina è una scansione senza testo riconosciuto o se ciò che cerchi resta dove l'oscuramento non arriva, come nei segnalibri o nelle proprietà |
| **Rimuovi informazioni nascoste dal PDF** | PDF, **Rimuovi anche i commenti** | Toglie metadati, livelli e testo nascosti, script e allegati |
| **Salva PDF come PDF/A** | PDF | Una copia PDF/A-2b per l'archiviazione |
| **Proteggi PDF con password** | PDF, **Password**, **Password proprietario** (vuota: la stessa), **Permetti la stampa**, **Permetti la copia**, **Permetti le modifiche** (sì all'inizio) | La password per aprire il PDF, con cifratura AES-256, e i permessi |

### Leggere e aprire

| Azione | Parametri | Cosa fa |
| :--- | :--- | :--- |
| **Ottieni testo dal PDF** | PDF | Il testo in ordine di lettura, con una riga vuota tra le pagine |
| **Riassumi PDF** | PDF | Il riassunto dell'[assistente](/progetti/nabu/docs/lettura-e-assistente), fatto sul dispositivo con Apple Intelligence |
| **Apri PDF in sola lettura** | **File** | Apre il documento in Nabu in [sola lettura](/progetti/nabu/docs/lettura-e-assistente) |
| **Apri PDF recente** | **Documento** | Apre in Nabu uno dei documenti recenti, cercato per nome |

Le azioni che restituiscono un file lavorano senza aprire Nabu e danno file nuovi, da passare all'azione successiva del comando rapido; gli originali non cambiano. **Ottieni testo dal PDF** e **Riassumi PDF** restituiscono del testo.

### Siri

Le frasi pronte per Siri sono: «Unisci PDF con Nabu», «Riduci un PDF con Nabu», «Riconosci il testo con Nabu», «Aggiungi una filigrana con Nabu», «Dividi un PDF con Nabu», «Esporta le pagine come immagini con Nabu», «Riassumi un PDF con Nabu», «Oscura un PDF con Nabu», «Proteggi un PDF con Nabu» e «Apri un PDF in sola lettura con Nabu».

Su iPhone e iPad parte delle stesse operazioni c'è anche nell'[azione di Nabu](/progetti/nabu/docs/iphone-e-ipad) del menu Condividi e dell'app File.

## Widget

Il widget **Documenti recenti**, piccolo, medio o grande, mostra gli ultimi PDF aperti in Nabu con la miniatura della prima pagina: quello piccolo il più recente, gli altri fino a quattro o sei documenti. Un tocco o un clic su un documento lo apre in Nabu. Finché non apri un PDF, il widget dice «Apri un PDF in Nabu e comparirà qui.». C'è su iPhone, iPad e Mac.

## Controlli

- **Scansiona documento** (iPhone e iPad): nel Centro di Controllo, sulla schermata di blocco o nel tasto Azione apre Nabu sulla fotocamera e fa un PDF nuovo dalla scansione.
- **Nuovo PDF dagli appunti** (Mac): nel Centro di Controllo o nella barra dei menu fa un PDF nuovo da ciò che hai copiato, come **Archivio › Nuovo dagli appunti**.

Gli stessi due comandi ci sono anche come azioni in Comandi Rapidi.
