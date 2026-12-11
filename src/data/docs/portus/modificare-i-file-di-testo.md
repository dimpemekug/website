---
title: "Modificare i file di testo"
description: "Come modificare un file di testo sul server con Portus: l'editor integrato, codifiche, controllo delle modifiche altrui e, sul Mac, Modifica con un'altra app."
project: "portus"
order: 4
section: "File"
---

Un file di configurazione, una pagina HTML o un `.htaccess` si correggono senza scaricarli a mano: Portus scarica il file in una cartella temporanea, lo apre e al salvataggio lo ricarica al suo posto.

## L'editor di Portus

Scegli **Modifica testo** nel menu del file. L'editor usa un carattere a larghezza fissa, senza correzione automatica. In basso ci sono il percorso, la codifica, **CRLF** per i file con gli a capo di Windows e **Modificato** quando ci sono modifiche da salvare.

- **Limite**: 2 MB. Un file più grande va scaricato.
- **Codifiche**: UTF-8 (anche con BOM) e UTF-16 con BOM. Codifica e a capo restano quelli del file. I file in altre codifiche, come Latin-1, e i file binari non si aprono.
- **Salva** (<kbd>⌘</kbd> <kbd>S</kbd>) ricarica il file sul server.
- **Chiudi** con modifiche non salvate chiede se **Salvare**, **Annullare le modifiche** o tornare all'editor.

### Se il file è cambiato sul server

Prima di salvare Portus controlla dimensione e data del file sul server. Se qualcuno l'ha cambiato dopo che l'hai aperto, avvisa che salvando le sue modifiche vengono sostituite dalle tue: puoi scegliere **Sostituisci la versione del server** o annullare.

## Modifica con un'altra app (Mac)

Sul Mac **Modifica con** apre il file nell'**App predefinita** per quel tipo o in una delle app che lo aprono. Portus tiene d'occhio la copia locale: **ogni salvataggio** viene ricaricato sul server poco dopo, e un avviso dice se è andato a buon fine.

- Vale lo stesso limite di 2 MB, ma qualsiasi codifica.
- Qui Portus **non controlla** se il file è cambiato sul server: il salvataggio sostituisce la versione del server.
- Scegliere di nuovo **Modifica con** sullo stesso file lo riapre senza scaricarlo.
- Quando ti scolleghi dal server le copie locali vengono cancellate.
