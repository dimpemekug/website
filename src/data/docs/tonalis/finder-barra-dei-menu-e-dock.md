---
title: "Finder, barra dei menu e Dock"
description: "Usare Tonalis senza aprire la finestra: i servizi nel menu contestuale del Finder, Apri con, l'icona nel Dock, la barra dei menu e l'apertura all'accesso."
project: "tonalis"
order: 7
section: "Automazione"
---

## Il menu contestuale del Finder

Con il clic destro su un file nel Finder, sotto **Azioni rapide** o **Servizi**, Tonalis aggiunge tre voci:

| Voce | Su | Cosa fa |
| :--- | :--- | :--- |
| **Converti con Tonalis** | file audio, video, cartelle | Converte subito con il preset (o il formato) e la destinazione scelti nella finestra, anche con l'avvio manuale |
| **Apri nello Studio di Tonalis** | file audio e video | Apre il file nello [Studio](/progetti/tonalis/docs/studio) |
| **Modifica i tag con Tonalis** | file audio, cartelle | Apre file e cartelle nella [finestra Tag](/progetti/tonalis/docs/tag-e-copertina) |

Le voci funzionano anche con Tonalis chiusa: l'app si apre da sola. macOS registra i servizi quando Tonalis è nella cartella Applicazioni; se non li vedi, controlla che siano accesi in Impostazioni di Sistema › Tastiera › Abbreviazioni da tastiera › Servizi.

## Apri con e Dock

- **Apri con › Tonalis** nel Finder apre il file nello Studio. Tonalis non diventa l'app predefinita per i file audio: compare tra le alternative.
- Un file trascinato sull'**icona di Tonalis nel Dock** si apre nello Studio.
- Durante una conversione l'icona nel Dock mostra quanti file mancano e una barra di avanzamento.

## La barra dei menu

L'icona di Tonalis nella barra dei menu è accesa per impostazione predefinita; durante una conversione diventa piena. Il suo menu contiene:

- lo stato: «Converto 4 file · 52%» con **Annulla tutto**, oppure «Nessuna conversione in corso»;
- **Apri Tonalis**, **Converti file…** e **Apri nello Studio…**;
- se ci sono [cartelle sorvegliate](/progetti/tonalis/docs/cartelle-sorvegliate), una voce per accendere e spegnere ciascuna e **Sospendi tutte**;
- **Impostazioni…** e **Esci da Tonalis**.

Con l'icona nella barra dei menu, o con una cartella sorvegliata attiva, Tonalis resta aperta anche quando chiudi l'ultima finestra. L'icona si spegne con **Mostra Tonalis nella barra dei menu** in Impostazioni › Generale.

## Aprire Tonalis all'accesso

**Apri Tonalis all'accesso**, in Impostazioni › Generale, è spenta per impostazione predefinita. Accesa, Tonalis si apre quando entri nel tuo account sul Mac, così le cartelle sorvegliate lavorano da subito. Si spegne dalla stessa impostazione o da Impostazioni di Sistema › Generale › Elementi login.

## Notifiche

Se alla fine di una conversione Tonalis è dietro le altre app, una notifica dice quanti file sono pronti e quanti non sono riusciti, con **Mostra nel Finder**. Si spegne con **Avvisa quando la conversione è finita** in Impostazioni › Conversione, o da Impostazioni di Sistema › Notifiche.
