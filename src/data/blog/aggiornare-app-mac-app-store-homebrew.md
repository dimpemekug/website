---
title: "Come aggiornare tutte le app del Mac, non solo quelle dell'App Store"
seoTitle: "Aggiornare tutte le app del Mac: App Store, Homebrew e web"
description: Il Mac App Store aggiorna solo le app che arrivano da lì. Le altre si aggiornano da sole, con Homebrew o per niente. Come capire da dove viene ogni app, come tenerle tutte in pari e come riconoscere un aggiornamento falso.
seoDescription: "Come aggiornare le app del Mac che arrivano dall'App Store, da Homebrew o dal web, e come distinguere un aggiornamento vero da uno falso."
pubDatetime: 2026-12-22T09:00:00Z
modDatetime: 2026-12-22T10:02:00Z
related:
  - app-mac-connessioni-internet-firewall
  - torrent-sicuri-mac-2026
  - macos-27-golden-gate-fine-intel-2026
relatedProjects:
  - recens
sources:
  - title: "Use the App Store to update apps on Mac"
    publisher: "Apple"
    url: "https://support.apple.com/guide/app-store/update-purchased-apps-fir9b01adda3/mac"
  - title: "FAQ (Frequently Asked Questions)"
    publisher: "Homebrew"
    url: "https://docs.brew.sh/FAQ"
  - title: "Homebrew 5.0.0"
    publisher: "Homebrew"
    url: "https://brew.sh/2025/11/12/homebrew-5.0.0/"
  - title: "MacUpdater Shuts Down, Leaving Users Searching for Alternatives"
    publisher: "TidBITS"
    url: "https://tidbits.com/2026/01/09/macupdater-shuts-down-leaving-users-searching-for-alternatives/"
tags:
  - macos
  - cybersecurity
  - productivity
draft: false
---

Apri l'App Store, vai in Aggiornamenti, premi Aggiorna tutto e pensi di aver finito. In realtà hai aggiornato solo le app scaricate da lì. Il browser, il lettore video, l'editor di testo e l'utility presa dal sito dello sviluppatore seguono strade diverse, e qualcuna può essere ferma da anni senza che nulla lo segnali. Per tenerle tutte in pari basta sapere da dove arriva ognuna, e fare attenzione a chi propone l'aggiornamento.

<figure>
  <img
    src="https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=1200&q=80"
    alt="Un MacBook aperto su un tavolo di legno, con le icone delle app nel Dock in fondo allo schermo"
    width="1200"
    height="1800"
  />
  <figcaption class="text-center">
    Nel Dock le app sembrano tutte uguali, ma ognuna può ricevere gli aggiornamenti da una fonte diversa.
  </figcaption>
</figure>

## Da dove arrivano gli aggiornamenti

1. **Mac App Store.** Lo store tiene il conto delle app scaricate con il tuo account e le aggiorna tutte insieme. Può farlo anche da solo: apri App Store, scegli App Store › Impostazioni e attiva gli aggiornamenti automatici.
2. **L'app stessa.** Molte app scaricate dal web controllano da sole se c'è una versione nuova, spesso con Sparkle, un componente open source molto diffuso tra gli sviluppatori per Mac. Di solito c'è anche una voce per cercare gli aggiornamenti nel menu con il nome dell'app. Il limite è che il controllo parte quando apri l'app: quelle che usi due volte l'anno restano indietro.
3. **Homebrew.** È un gestore di pacchetti che si usa dal Terminale e installa anche app con finestre e icone, che chiama *cask*. Aggiorna quelle installate con lui, non le altre.
4. **Nessuno.** Alcune app non hanno alcun controllo. Per queste resta il sito dello sviluppatore, da visitare ogni tanto.

## Capire da dove viene un'app

Nella cartella Applicazioni seleziona l'app e premi <kbd>⌘</kbd> <kbd>I</kbd>: la finestra delle informazioni mostra la versione installata e, per molte app scaricate dal web, il sito di provenienza. Per avere un elenco completo c'è l'app Informazioni di Sistema: alla voce **Applicazioni** ogni riga riporta versione e origine, e distingue le app dell'App Store da quelle di sviluppatori identificati.

Se usi Homebrew, `brew list --cask` mostra le app che gestisce lui.

## Aggiornare con Homebrew

Bastano pochi comandi.

1. **Guardare.** `brew update` scarica l'elenco delle versioni, `brew outdated` mostra cosa è rimasto indietro.
2. **Aggiornare.** `brew upgrade` aggiorna tutto, `brew upgrade --cask` solo le app. Nelle versioni recenti Homebrew mostra cosa sta per fare e chiede conferma.
3. **Le app che si aggiornano da sole.** Per queste Homebrew confronta la versione che trova davvero sul disco, e interviene solo se risulta più vecchia. Quando il confronto non è affidabile, le salta: per includerle c'è l'opzione `--greedy`.
4. **Affidargli un'app già installata.** `brew install --cask --adopt nome-app` prende in carico un'app scaricata a mano, se è identica a quella che Homebrew installerebbe.

C'è una novità da conoscere. Dal 1° settembre 2026 Homebrew ha disattivato le app del suo catalogo ufficiale che non superano i controlli di Gatekeeper, la protezione di macOS che verifica firma e provenienza: a dicembre 2026 sono più di 600. Se ne hai installata una, non riceverà più aggiornamenti da lì, e conviene cercare la versione firmata dello sviluppatore o un'alternativa.

## Vedere tutto in una lista

Per anni la risposta più comune è stata MacUpdater, che però ha chiuso il 1° gennaio 2026. Tra le app che fanno un lavoro simile c'è Latest, gratuita e open source, che copre App Store e Sparkle. Updatest aggiunge Homebrew e altre fonti. Nessuna riconosce proprio tutto: le app senza un canale di aggiornamento restano fuori da qualsiasi elenco.

[Recens](/progetti/recens/), gratuita, riunisce App Store, Homebrew e Sparkle in un'unica lista. Per gli aggiornamenti Sparkle controlla che la versione nuova sia firmata dallo stesso sviluppatore di quella che hai, e altrimenti non la installa; prima di sostituire un'app con Homebrew o Sparkle ne conserva una copia, per poter tornare indietro. Funziona sui Mac con chip Apple e macOS 15 o successivo, e si scarica da GitHub, fuori dal Mac App Store. La guida spiega [come sceglie la fonte e cosa verifica](/progetti/recens/docs/fonti-e-controllo-delle-firme/).

## Riconoscere un aggiornamento falso

L'aggiornamento è anche un travestimento comodo, perché chiede proprio quello che serve a un malware: installare qualcosa, subito. Nel marzo 2026 Malwarebytes ha descritto un sito che imitava quello di CleanMyMac e invitava a incollare un comando nel Terminale. Chi lo faceva installava un programma che ruba password, dati del browser e portafogli di criptovalute. Da macOS 26.4 il Terminale avvisa quando si incolla un comando sospetto, ma l'avviso si può ignorare.

1. **Chi lo chiede.** Una pagina web non sa quali versioni hai installato. Se un sito dice che il browser o un'altra app è da aggiornare, chiudi la pagina e controlla dall'app.
2. **Cosa chiede.** Un aggiornamento normale non passa da un comando da incollare nel Terminale. Se non hai deciso tu di usare Homebrew o uno strumento simile, fermati.
3. **Da dove si scarica.** Scrivi tu l'indirizzo dello sviluppatore invece di seguire il primo risultato di ricerca, che può essere un annuncio.
4. **Chi lo ha firmato.** Se macOS dice che non può verificare lo sviluppatore, non forzare l'apertura per abitudine: cerca prima una versione firmata.

> **Suggerimento:** per sapere chi ha firmato un'app, scrivi nel Terminale `codesign -dv --verbose=2` seguito da uno spazio, trascina l'app nella finestra e premi Invio. La prima riga `Authority` riporta il nome dello sviluppatore, che deve restare lo stesso da una versione all'altra.

## Subito o con calma

Non tutti gli aggiornamenti hanno la stessa urgenza. Browser, programmi di posta, lettori di documenti e tutto ciò che apre file o pagine ricevuti da altri vanno aggiornati appena possibile, perché è lì che una falla si sfrutta più facilmente. Per il resto si può aspettare qualche giorno, soprattutto quando cambia il numero principale, per esempio dalla 4 alla 5: può servire una nuova licenza, o cambiare il formato dei documenti. Prima di un passaggio del genere conviene avere un backup recente.

L'altra metà del lavoro è togliere. Un'app che non apri da un anno è una cosa in meno da aggiornare, e spesso [un programma in meno che si collega a internet](/posts/app-mac-connessioni-internet-firewall/) senza che tu lo sappia.

## Cosa tenere a mente

Sul Mac non c'è un unico posto che aggiorna tutto, e probabilmente non ci sarà finché le app potranno arrivare da più fonti. Basta però un'abitudine semplice: aggiornamenti automatici accesi nell'App Store, un giro ogni tanto sulle altre app, e la regola di partire sempre dall'app o dal sito dello sviluppatore, mai da un avviso comparso in una pagina web.
