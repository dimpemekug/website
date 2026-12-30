---
title: "Modelli, nota del giorno e versioni"
description: "I modelli di Charta nel benvenuto e nelle cartelle, la nota del giorno, la cronologia delle versioni delle note e l'anteprima Quick Look dei file Markdown."
project: "charta"
order: 10
section: "Modelli e versioni"
---

Charta ha due tipi di modelli: quelli per un **documento nuovo**, nel benvenuto, e quelli di una **cartella**, che sono note della cartella stessa. Nelle cartelle ci sono anche la nota del giorno e le versioni delle note. In fondo alla pagina, l'anteprima Quick Look dei file Markdown.

## Modelli per un documento nuovo

Charta ha dieci modelli pronti, scritti nella lingua dell'app e con la data di oggi: **Vuoto**, **Appunti**, **Riunione**, **Diario** (con un obiettivo di parole), **Progetto**, **Articolo** (con front matter e sommario `[TOC]`), **README**, **Da fare**, **Lettera** e **Studio**.

- **Mac**: la finestra **Benvenuto in Charta** ha tre schede, **Recenti**, **Modelli** e **I tuoi modelli**. Un clic su un modello apre un documento nuovo senza titolo con quel testo. **Archivio › Nuovo da modello…** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>N</kbd>) apre il benvenuto sulla scheda dei modelli.
- **iPhone e iPad**: nella schermata iniziale **Nuovo documento** apre un menu con **Documento vuoto**, gli ultimi quattro modelli pronti che hai usato (all'inizio **Appunti**, **Riunione**, **Diario** e **Da fare**), il sottomenu **I tuoi modelli**, se ne hai, e **Tutti i modelli…**. Quest'ultima voce apre la galleria **Modelli**, con le miniature di quelli pronti e dei tuoi: un tocco crea il documento.

### I tuoi modelli

Un tuo modello è un normale file Markdown che resta dove l'hai salvato: Charta lo ricorda, senza farne copie.

- **Salva come modello…** salva il testo del documento aperto in un file nuovo e lo aggiunge ai modelli. Sul Mac è nel menu **Archivio**, su iPhone e iPad nel menu **Altro** (…) della barra; c'è anche nel riquadro dei comandi.
- **Mac**: nella scheda **I tuoi modelli**, **Aggiungi modello…** aggiunge file Markdown che hai già. Con il tasto destro su un modello: **Nuovo documento**, **Mostra nel Finder** e **Togli dall'elenco**.
- **iPhone e iPad**: in fondo alla galleria, sotto **I tuoi modelli**, **Aggiungi…** sceglie i file dall'app File. Tenendo premuto un tuo modello compare **Togli dai modelli**.

Togliere un modello dall'elenco non cancella il file.

## Modelli della cartella

In una cartella aperta come progetto, i modelli sono le note della sottocartella `templates` (il nome si cambia nelle impostazioni del progetto, vedi sotto). **Nuova nota da modello** le elenca: sul Mac nel menu **Archivio** e nel menu **+** della barra laterale, su iPhone e iPad nel menu **Altro** della barra laterale. Nel riquadro dei comandi ogni modello è una voce «Nuova nota da «…»». Se la cartella non ha modelli, il menu dice dove metterli.

La nota nuova si chiama «Senza titolo» e nasce nella cartella selezionata. Nel testo del modello questi segnaposti vengono sostituiti:

| Segnaposto | Diventa |
|---|---|
| `{{title}}` | il nome della nota |
| `{{date}}` | la data di oggi, per esempio `2026-12-01` |
| `{{time}}` | l'ora, per esempio `14:30` |
| `{{date:dd/MM/yyyy}}`, `{{time:HH.mm}}` | la data o l'ora nel formato scritto dopo i due punti |
| `{{cursor}}` | il punto dove va il cursore; senza, il cursore va alla fine |

Maiuscole e spazi dentro le graffe non contano; un segnaposto che Charta non conosce resta com'è.

## Nota del giorno

**Nota del giorno** (<kbd>⌘</kbd> <kbd>D</kbd>) apre la nota di oggi e, se non c'è, la crea: all'inizio è `Diario/2026-12-01.md`, con le cartelle che mancano. Sul Mac è nel menu **Archivio** e nel menu **+** della barra laterale; su iPhone e iPad nel menu **Altro** della barra laterale, e con una tastiera anche <kbd>⌘</kbd> <kbd>D</kbd>. C'è anche nel riquadro dei comandi.

**Giorno prima** e **Giorno dopo** aprono (o creano) la nota del giorno accanto: partono dalla nota del giorno aperta, altrimenti da oggi. Sul Mac sono sempre nel menu **Archivio**; nel menu **+** e nel menu **Altro** di iPhone e iPad compaiono quando è aperta una nota del giorno.

Una nota del giorno nuova ha come titolo il giorno per esteso, per esempio «Martedì 1 dicembre 2026». Se nelle impostazioni del progetto hai scelto un modello, prende invece il testo del modello, con i segnaposti sostituiti.

### Impostazioni del progetto

Nelle **Impostazioni del progetto…** (menu contestuale del progetto nella barra laterale), la sezione **Nota del giorno e modelli**:

| Impostazione | Valori | Predefinito |
|---|---|---|
| Cartella delle note del giorno | una cartella del progetto, anche con sottocartelle (`Diario/2026`) | `Diario` |
| Nome del file | il formato della data, con giorno (`d`), mese (`M`) e anno (`y`) | `yyyy-MM-dd` |
| Modello della nota del giorno | **Nessuno: la data come titolo** o una nota dei modelli della cartella | Nessuno |
| Cartella dei modelli | una cartella del progetto | `templates` |

Sotto, Charta mostra il nome del file della nota di oggi. Un formato senza giorno, mese o anno non vale e si usa quello predefinito.

## Versioni delle note

Per le note delle cartelle Charta tiene copie del testo nel proprio spazio sul dispositivo, mai nella tua cartella. Fa una copia quando apri una nota, quando la lasci e quando la chiudi, e mentre scrivi al più una ogni dieci minuti, solo se il testo è cambiato. Tiene tutte le copie delle ultime 24 ore, poi una al giorno, per 90 giorni e al massimo 100 copie per nota. Se rinomini o sposti una nota, le sue copie la seguono. I documenti aperti da soli non hanno queste versioni.

**Versioni della nota…** apre il riquadro **Versioni di «…»**: sul Mac dal menu **Archivio**, su iPhone e iPad dal menu **Altro** della barra laterale o dell'editor, e dal riquadro dei comandi.

L'elenco mostra le copie dalla più recente, con data e ora, quanto tempo fa, la dimensione e le righe aggiunte e tolte rispetto alla copia prima (+ in verde, − in rosso). Scelta una copia:

- **Confronta**: **Con il testo attuale** o **Con la versione prima**. Le righe tolte sono in rosso, quelle aggiunte in verde, con tre righe intorno per capire dove sono, e il conto delle righe aggiunte e tolte.
- **Ripristina…**: dopo la conferma il testo della nota diventa quello della copia. Si annulla come una modifica qualsiasi, e il testo di prima resta tra le versioni.

In **Impostazioni › Generali**, la sezione **Versioni** ha **Cronologia delle versioni delle note** (accesa all'inizio), lo **Spazio occupato** dalle copie ed **Elimina tutte le versioni…**, che cancella solo le copie, non le note, e non si può annullare.

## Quick Look

Charta porta un'anteprima Quick Look per i file Markdown, spenta all'inizio. Con **Impostazioni › Anteprima › Anteprima formattata in Quick Look** accesa, la barra spaziatrice nel Finder (Mac) e l'anteprima dell'app File (iPhone e iPad) mostrano il documento formattato, con lo stile dell'anteprima e il tuo CSS personalizzato. Formule e diagrammi restano scritti come nel testo, le immagini non compaiono, e i file oltre 2 MB si vedono come testo. Spenta, Quick Look mostra il testo così com'è.

Sul Mac, per usare l'anteprima Quick Look di un'altra app, togli Charta in **Impostazioni di Sistema › Generali › Elementi login ed estensioni › Quick Look**: spegnere l'opzione in Charta non basta, perché Charta continua a rispondere con il testo semplice.
