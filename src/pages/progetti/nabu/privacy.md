---
layout: ../../../layouts/LegalLayout.astro
title: "Privacy di Nabu"
description: "Privacy di Nabu, editor PDF per Mac, iPhone e iPad: nessun dato raccolto, documenti sul dispositivo, rete solo per la firma a lungo termine."
lastUpdated: 2026-12-15
---

Nabu è un editor di PDF per Mac, iPhone e iPad. Non raccoglie dati personali e non li invia allo
sviluppatore.

## Nessuna raccolta di dati

- Non ci sono account, registrazioni, servizi di analisi, pubblicità o SDK di terze parti.
- L'app non ha un server: lo sviluppatore non riceve nulla di ciò che fai con Nabu.
- I documenti che apri, modifichi e salvi restano dove li tieni tu: sul dispositivo, in iCloud
  Drive o nel servizio cloud che hai scelto nell'app File o nel Finder.

## Quando l'app si collega a Internet

Solo in un caso, e solo se lo chiedi tu: la **firma digitale a lungo termine**. L'opzione è spenta
all'inizio. Quando firmi con l'opzione accesa, Nabu:

- chiede una **marca temporale** al server che hai scelto (DigiCert, Sectigo, GlobalSign, FreeTSA
  o uno indicato da te). Al server va solo un'impronta della firma, cioè un numero calcolato dal
  documento: il contenuto del documento non lascia il dispositivo;
- chiede lo **stato dei certificati** ai servizi di verifica (OCSP e liste di revoca) indicati nei
  certificati stessi, per sapere se sono ancora validi.

Sono servizi di terzi, con le loro informative. Le richieste partono senza cookie e senza cache.
Fuori da questo caso l'app non si collega a nulla.

## iCloud

Se hai iCloud attivo, Nabu tiene uguali su tutti i tuoi dispositivi le **firme disegnate**, il
**nome dell'autore** delle annotazioni e gli **stili degli strumenti** (colori, spessori,
filigrana, timbri). Passano per l'archivio chiave-valore di iCloud del tuo account Apple: lo
sviluppatore non li vede. Lo stesso vale per Handoff e AirDrop, servizi di sistema gestiti da Apple.

## Fotocamera, microfono e foto

- La **fotocamera** serve solo per scansionare i fogli quando scegli Scansiona documenti; l'app
  chiede il permesso la prima volta.
- Il **microfono** serve solo per registrare una nota vocale sulla pagina, quando lo scegli tu;
  la registrazione resta allegata al PDF.
- Le **foto** si scelgono con il selettore di sistema: l'app riceve solo quelle che scegli, senza
  accesso alla libreria.

## Elaborazione sul dispositivo

- Il **riconoscimento del testo** (OCR) delle scansioni e delle pagine fatte di immagini avviene
  sul dispositivo.
- L'**assistente** (riassunti, domande sul documento, suggerimenti per segnalibri e moduli) e le
  descrizioni delle immagini usano Apple Intelligence **sul dispositivo**: il testo del documento
  non ne esce.
- La **lettura ad alta voce** usa le voci del sistema, sul dispositivo.
- La **traduzione** (del testo selezionato e nella vista di lettura) usa il servizio di traduzione di Apple sul dispositivo:
  il testo non ne esce. La prima volta il sistema può scaricare da Apple i pacchetti della lingua.

## Certificati e firme

- Le **identità digitali** del portachiavi si usano dove sono: l'app non le copia.
- Un **file .p12** scelto per firmare o per aprire un documento cifrato si legge solo per quella
  volta e non viene salvato.
- Le **firme disegnate** si salvano nella cartella dell'app sul dispositivo e, con iCloud attivo,
  come detto sopra.

## Dati che restano sul dispositivo

- **Preferenze** (zoom, disposizione delle pagine, barra laterale, voce della lettura, nome
  dell'autore e simili) nelle impostazioni dell'app.
- **Documenti recenti**: un elenco con i riferimenti ai file, nelle impostazioni dell'app.
- **Widget**: per mostrare i documenti recenti, l'app mette nome, cartella e una miniatura della
  prima pagina di ciascuno in uno spazio condiviso tra l'app e i suoi widget, sul dispositivo. Si
  vedono nella schermata Home, nella schermata di blocco e sulla scrivania del Mac solo se aggiungi
  il widget.
- **Miniature delle pagine**: una cache temporanea nella cartella dell'app.

Nessuno di questi dati viene letto dallo sviluppatore né inviato altrove.

## Contatti

Per domande sulla privacy: https://dimpemekug.com/progetti/nabu/
